import { aiMockService } from '../../features/ai/emailWriter/services/aiMockService';

// Determine if we should hit the real Python backend
const useRealAi = import.meta.env.VITE_USE_REAL_AI_BACKEND === 'true';
const baseUrl = import.meta.env.VITE_AI_BACKEND_URL || 'http://localhost:8000';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const aiApi = {
  /**
   * Generates email contents in a streaming fashion.
   * Returns an async generator yielding text chunks.
   */
  generateEmailStream: async function* (prompt, tone = 'Professional', length = 'Medium') {
    if (!useRealAi) {
      // Fallback to client-side mock streaming
      yield* aiMockService.generateEmailStream(prompt, tone, length);
      return;
    }

    const response = await fetch(`${baseUrl}/api/v1/ai/generate-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, tone, length }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Failed to generate email (Status: ${response.status})`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        yield decoder.decode(value, { stream: true });
      }
    } finally {
      reader.releaseLock();
    }
  },

  /**
   * Analyzes an email for spam triggers and deliverability.
   */
  analyzeSpam: async (content) => {
    if (!useRealAi) {
      await delay(1200);
      return {
        score: 85,
        deliverability: 'Good',
        issues: [
          { type: 'warning', text: 'Excessive use of exclamation marks detected.' },
          { type: 'danger', text: 'Spam trigger phrase found: "Free Money"' },
          { type: 'success', text: 'Good text-to-image ratio.' },
          { type: 'success', text: 'No broken links detected.' }
        ]
      };
    }

    const response = await fetch(`${baseUrl}/api/v1/ai/analyze-spam`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Failed to analyze spam (Status: ${response.status})`);
    }

    return response.json();
  },

  /**
   * Optimizes an email subject line and predicts open rate.
   */
  optimizeSubject: async (subject) => {
    if (!useRealAi) {
      await delay(1200);
      return {
        suggestions: [
          { text: `🚀 ${subject} - Don't miss out!`, score: 92, type: 'Urgency' },
          { text: `Quick question about ${subject.toLowerCase()}`, score: 88, type: 'Curiosity' },
          { text: `Exclusive: ${subject} inside`, score: 85, type: 'Exclusive' },
          { text: `Here's what you need to know about ${subject.toLowerCase()}`, score: 82, type: 'Informative' }
        ]
      };
    }

    const response = await fetch(`${baseUrl}/api/v1/ai/optimize-subject`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ subject }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Failed to optimize subject line (Status: ${response.status})`);
    }

    return response.json();
  }
};
