const templates = {
  default: "Here is a draft for your email:\n\n" +
           "Subject: Exciting News! \uD83C\uDF89\n\n" +
           "Hi {{firstName}},\n\n" +
           "We are thrilled to announce some major updates that we know you'll love. Our team has been working hard to bring you the best experience possible.\n\n" +
           "### What's New?\n" +
           "* **Feature A**: It's faster and more reliable.\n" +
           "* **Feature B**: Completely redesigned interface.\n" +
           "* **Feature C**: AI-powered insights.\n\n" +
           "You can check out the full changelog here:\n" +
           "```javascript\n" +
           "// A quick code snippet example\n" +
           "console.log('Welcome to the new era!');\n" +
           "```\n\n" +
           "Let us know what you think!\n\n" +
           "Best regards,  \n" +
           "The Team",

  welcome: "Subject: Welcome to the family! \uD83D\uDC4B\n\n" +
           "Hi {{firstName}},\n\n" +
           "Welcome aboard! We are so glad to have you with us. \n\n" +
           "Here are three quick things you can do to get started:\n" +
           "1. **Complete your profile**: Add a photo and your preferences.\n" +
           "2. **Explore the dashboard**: Familiarize yourself with the tools.\n" +
           "3. **Say hi**: Reply to this email if you have any questions!\n\n" +
           "We're here to help you succeed.\n\n" +
           "Cheers,  \n" +
           "The Onboarding Team"
};

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const aiMockService = {
  // Returns an async generator to simulate streaming
  generateEmailStream: async function* (prompt, tone = 'Professional', length = 'Medium') {
    // 1. Simulate "Thinking" phase (1.5 seconds)
    await delay(1500);

    // Pick template based on prompt content
    const p = prompt.toLowerCase();
    let text = templates.default;
    if (p.includes('welcome') || p.includes('onboard')) {
      text = templates.welcome;
    }

    // Split text into chunks to stream
    const chunks = text.match(/.{1,4}/g) || []; // Stream 4 characters at a time
    
    for (const chunk of chunks) {
      await delay(20); // 20ms delay per chunk (approx 50 chunks per sec)
      yield chunk;
    }
  }
};
