import os
from typing import TypedDict, Literal, Dict, Any, Generator
from dotenv import load_dotenv

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langgraph.graph import StateGraph, END

from app.schemas.ai import (
    SpamAnalysisResponse,
    SubjectOptimizationResponse,
)

load_dotenv()

# Initialize ChatGroq LLM
def get_llm(temperature: float = 0.7, streaming: bool = False):
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key or api_key == "your_groq_api_key_here":
        raise ValueError("GROQ_API_KEY is not set in environment variables. Please provide a valid Groq API Key.")
    
    # We use llama-3.1-8b-instant for fast and reliable operations
    return ChatGroq(
        model="llama-3.1-8b-instant",
        temperature=temperature,
        streaming=streaming,
        groq_api_key=api_key
    )

# =====================================================================
# 1. SUBJECT OPTIMIZER SERVICE
# =====================================================================
def optimize_subject_line(subject_text: str) -> SubjectOptimizationResponse:
    llm = get_llm(temperature=0.8)
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", (
            "You are an elite email marketer and copywriter. Analyze the user's email description "
            "and generate exactly 4 optimized subject line suggestions. "
            "You must output exactly one suggestion for each of the following marketing angles:\n"
            "- Urgency (creates FOMO, has a time constraint or direct action)\n"
            "- Curiosity (teases information to make the user want to open the email to learn more)\n"
            "- Exclusive (makes the user feel valued or like they are getting a unique deal/offer)\n"
            "- Informative (clear, direct, and straightforward communication)\n\n"
            "Predict a realistic open rate score (0 to 100) for each suggestion based on current standards. "
            "Use emojis naturally to increase open rates where appropriate."
        )),
        ("human", "My email is about: {subject}")
    ])
    
    # Use LangChain structured output parsing
    structured_llm = llm.with_structured_output(SubjectOptimizationResponse)
    chain = prompt | structured_llm
    
    return chain.invoke({"subject": subject_text})


# =====================================================================
# 2. SPAM ANALYZER SERVICE
# =====================================================================
def analyze_email_spam(content: str) -> SpamAnalysisResponse:
    import json
    from langchain_core.output_parsers import StrOutputParser

    llm = get_llm(temperature=0.2)

    prompt = ChatPromptTemplate.from_messages([
        ("system", (
            "You are an email deliverability and compliance expert. Analyze the provided email content "
            "to detect potential spam triggers and assess deliverability.\n\n"
            "Respond ONLY with a valid JSON object (no markdown, no explanation) in this exact format:\n"
            '{{"score": <integer 0-100>, "deliverability": "<Good|Fair|Poor>", '
            '"issues": [{{"type": "<success|warning|danger>", "text": "<description>"}}]}}\n\n'
            "Rules:\n"
            "- score: 0 = guaranteed spam, 100 = perfectly safe\n"
            "- deliverability: 'Good' (score >= 70), 'Fair' (40-69), 'Poor' (< 40)\n"
            "- issues: 3-5 items covering detected problems and positive traits\n"
            "- type 'danger': heavy spam flags that must be removed\n"
            "- type 'warning': items that can be optimized\n"
            "- type 'success': good email practices found\n"
            "Output ONLY the JSON object, nothing else."
        )),
        ("human", "Email Content to Analyze:\n\n{content}")
    ])

    chain = prompt | llm | StrOutputParser()
    raw = chain.invoke({"content": content})

    # Strip any accidental markdown fences
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    raw = raw.strip()

    data = json.loads(raw)
    return SpamAnalysisResponse(**data)


# =====================================================================
# 3. EMAIL WRITER SERVICE (LANGGRAPH WORKFLOW)
# =====================================================================

class EmailState(TypedDict):
    prompt: str
    tone: str
    length: str
    draft: str
    critique: str
    revision_count: int
    final_email: str

def draft_node(state: EmailState) -> Dict[str, Any]:
    """Generates the initial draft based on prompt, tone, and length."""
    llm = get_llm(temperature=0.7)
    
    prompt_template = ChatPromptTemplate.from_messages([
        ("system", (
            "You are a professional copywriter. Draft an email based on the user's request. "
            "Adhere strictly to the requested tone and length.\n"
            "Format the email beautifully. Make sure to structure it with a Subject line "
            "at the very top (e.g., 'Subject: Your Subject Line Here'), followed by the email body. "
            "Use markdown naturally for headings, bullet points, or callouts."
        )),
        ("human", "Write an email with prompt: '{prompt}'. Tone: '{tone}'. Length: '{length}'.")
    ])
    
    chain = prompt_template | llm
    res = chain.invoke({
        "prompt": state["prompt"],
        "tone": state["tone"],
        "length": state["length"]
    })
    
    return {
        "draft": res.content,
        "revision_count": state.get("revision_count", 0) + 1
    }

def critique_node(state: EmailState) -> Dict[str, Any]:
    """Analyzes the draft email and provides constructive feedback."""
    llm = get_llm(temperature=0.3)
    
    prompt_template = ChatPromptTemplate.from_messages([
        ("system", (
            "You are a critical editor. Review the drafted email for compliance with the following instructions:\n"
            "- User Prompt: {prompt}\n"
            "- Tone: {tone}\n"
            "- Length: {length}\n\n"
            "Point out any formatting, tone, or content issues. If the email is perfect, "
            "reply with 'EXCELLENT'. Be specific in your feedback."
        )),
        ("human", "Drafted Email:\n\n{draft}")
    ])
    
    chain = prompt_template | llm
    res = chain.invoke({
        "prompt": state["prompt"],
        "tone": state["tone"],
        "length": state["length"],
        "draft": state["draft"]
    })
    
    return {"critique": res.content}

def refine_node(state: EmailState) -> Dict[str, Any]:
    """Revises the email draft incorporating editorial critique."""
    llm = get_llm(temperature=0.5)
    
    prompt_template = ChatPromptTemplate.from_messages([
        ("system", (
            "You are a professional editor. Revise the drafted email incorporating the provided critique "
            "feedback. Maintain the requested formatting with the Subject line at the top. Use markdown."
        )),
        ("human", "Draft:\n\n{draft}\n\nCritique Feedback:\n\n{critique}")
    ])
    
    chain = prompt_template | llm
    res = chain.invoke({
        "draft": state["draft"],
        "critique": state["critique"]
    })
    
    return {
        "draft": res.content,
        "revision_count": state["revision_count"] + 1
    }

def finalize_node(state: EmailState) -> Dict[str, Any]:
    """Sets the final draft as the output."""
    return {"final_email": state["draft"]}

def should_continue(state: EmailState) -> Literal["refine", "finalize"]:
    """Decides whether to refine further or finish based on revision count or feedback."""
    # We do a max of 2 revision passes to keep response time fast
    if state["revision_count"] >= 2 or "EXCELLENT" in state["critique"].upper():
        return "finalize"
    return "refine"

# Construct LangGraph Workflow
workflow = StateGraph(EmailState)

workflow.add_node("draft_email", draft_node)
workflow.add_node("critique_email", critique_node)
workflow.add_node("refine_email", refine_node)
workflow.add_node("finalize_email", finalize_node)

workflow.set_entry_point("draft_email")

workflow.add_edge("draft_email", "critique_email")
workflow.add_conditional_edges(
    "critique_email",
    should_continue,
    {
        "refine": "refine_email",
        "finalize": "finalize_email"
    }
)
workflow.add_edge("refine_email", "critique_email")
workflow.add_edge("finalize_email", END)

# Compile LangGraph app
email_writer_app = workflow.compile()

# Function to run graph and return result
def run_email_generator(prompt: str, tone: str = "Professional", length: str = "Medium") -> str:
    initial_state = {
        "prompt": prompt,
        "tone": tone,
        "length": length,
        "revision_count": 0
    }
    result = email_writer_app.invoke(initial_state)
    return result["final_email"]

# Function to stream the generated email tokens from final LLM call
def stream_email_generation(prompt: str, tone: str = "Professional", length: str = "Medium") -> Generator[str, None, None]:
    """
    To provide a smooth streaming experience in the frontend, we first run the 
    LangGraph feedback loop in the background, and then stream the final polished email tokens.
    """
    initial_state = {
        "prompt": prompt,
        "tone": tone,
        "length": length,
        "revision_count": 0
    }
    
    # 1. Run the graph up to the finalized content stage (fast execution)
    result = email_writer_app.invoke(initial_state)
    final_email = result["final_email"]
    
    # 2. To simulate streaming of the final result token-by-token (since LangGraph state is evaluated, 
    # and we want to stream the exact output to the user)
    # We stream it in small chunks of words/characters to avoid buffering
    import time
    
    words = final_email.split(" ")
    for i in range(0, len(words), 2):
        chunk = " ".join(words[i:i+2]) + " "
        time.sleep(0.04) # Simulate network streaming latency
        yield chunk
