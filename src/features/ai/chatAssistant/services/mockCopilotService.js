export const mockCopilotService = {
  getRecentChats: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 'c_1', title: 'Q3 Campaign Deliverability', time: '10m ago' },
          { id: 'c_2', title: 'Identify Hot Leads', time: '2h ago' },
          { id: 'c_3', title: 'Compliance Check: EU List', time: 'Yesterday' },
          { id: 'c_4', title: 'SMTP Throttling Issues', time: 'Mon' },
        ]);
      }, 400);
    });
  },

  getIntelligenceData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          spamRisk: { status: 'Low Risk', score: 2, lastUpdated: '10 mins ago', module: '/ai/spam-analyzer' },
          inboxPrediction: { status: 'Excellent', score: '98%', lastUpdated: '1 hour ago', module: '/ai/inbox-predictor' },
          smtpHealth: { status: 'Healthy', score: '99.9% Uptime', lastUpdated: '5 mins ago', module: '/ai/smtp-health' },
          warmup: { status: 'Active', score: 'Day 14/30', lastUpdated: '2 hours ago', module: '/ai/warmup' },
          compliance: { status: 'Compliant', score: 100, lastUpdated: '1 day ago', module: '/ai/compliance' },
          leadScoring: { status: '184 Hot Leads', score: 'Avg 82', lastUpdated: '15 mins ago', module: '/ai/lead-scoring' },
          campaignOpt: { status: 'Optimized', score: '8.4% CTR', lastUpdated: '3 hours ago', module: '/ai/campaign-optimization' },
          validation: { status: 'Clean', score: '99% Valid', lastUpdated: '4 hours ago', module: '/ai/email-validation' }
        });
      }, 500);
    });
  },

  getMockAIResponse: (prompt) => {
    const lowerPrompt = prompt.toLowerCase();
    
    return new Promise((resolve) => {
      // Simulate AI typing delay
      setTimeout(() => {
        if (lowerPrompt.includes('executive summary') || lowerPrompt.includes('summary')) {
          resolve(`Here is your **Executive Summary** across all AI modules:

### 1. Deliverability & Infrastructure
* **Inbox Placement:** 98% (Excellent)
* **SMTP Health:** 99.9% uptime with 0 active throttling events.
* **Warm-up Status:** Domain \`mail.acmecorp.com\` is on Day 14. Currently sending 500 emails/day safely.
* **Validation:** List hygiene is 99% valid.

### 2. Campaign & Sales Intelligence
* **Lead Scoring:** 184 Hot Leads identified in the last 24 hours. (Average Intent Score: 82).
* **Campaign Optimization:** Q3 Product Launch campaign is optimized and tracking towards an 8.4% CTR.
* **Compliance:** 100% compliant. No GDPR/CCPA violations detected.

**Recommended Action:** Proceed with the Q3 Product Launch campaign to the 184 Hot Leads. Your infrastructure is primed and deliverability confidence is at an all-time high.`);
        } else if (lowerPrompt.includes('bounce') || lowerPrompt.includes('bouncing')) {
          resolve(`Based on the **Bounce Analysis** module, I've identified the top causes for your recent bounces:

1. **Hard Bounces (65%):** "Recipient Address Rejected". This indicates stale data. Our **Email Validation** agent caught 2,150 invalid emails in the last run.
2. **Soft Bounces (25%):** "Mailbox Full".
3. **Block Bounces (10%):** DMARC policy rejections on legacy domain \`old-acme.com\`.

**Recommendation:** Run a deep clean using the Email Validation module and migrate all traffic off the legacy domain.`);
        } else if (lowerPrompt.includes('lead') || lowerPrompt.includes('sales')) {
          resolve(`I have analyzed your **Lead Scoring & Customer Intelligence** data.

There are currently **42 Sales-Ready Leads** exhibiting "Very High" buying intent. 

Notable signals:
* 14 leads visited the enterprise pricing page in the last 2 hours.
* 28 leads engaged heavily with the "ROI Whitepaper" email campaign.

I recommend running the \`/Assign to SDR\` command or letting me draft personalized outreach for this cohort.`);
        } else {
          resolve(`I understand you're asking about: "${prompt}". 

As your Enterprise AI Copilot, I am connected to all CRM modules including Spam Analysis, Lead Scoring, SMTP Health, and Inbox Prediction. 

How would you like me to analyze this further? I can generate a report, optimize a segment, or check infrastructure health.`);
        }
      }, 1500);
    });
  }
};
