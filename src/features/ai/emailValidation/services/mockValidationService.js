export const mockValidationService = {
  getValidationJobs: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 'job_all', name: 'All Uploaded Lists', count: 45210 },
          { id: 'job_q3', name: 'Q3 Enterprise Prospects', count: 12500 },
          { id: 'job_webinar', name: 'Webinar Registrants', count: 3200 },
          { id: 'job_cold', name: 'Cold Outreach Q2', count: 8500 },
        ]);
      }, 500);
    });
  },

  getContacts: async (listId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const contacts = [
          { id: 'c_1', email: 'john.smith@acme-corp.com', status: 'Valid', risk: 'Low', domain: 'acme-corp.com', isRole: false, isDisposable: false, lastVerified: '2 hours ago' },
          { id: 'c_2', email: 'admin@startup-hub.io', status: 'Risky', risk: 'Medium', domain: 'startup-hub.io', isRole: true, isDisposable: false, lastVerified: '1 day ago' },
          { id: 'c_3', email: 'fakeuser123@tempmail.org', status: 'Invalid', risk: 'High', domain: 'tempmail.org', isRole: false, isDisposable: true, lastVerified: '5 hours ago' },
          { id: 'c_4', email: 'info@globaltech.net', status: 'Valid', risk: 'Low', domain: 'globaltech.net', isRole: true, isDisposable: false, lastVerified: '2 days ago' },
          { id: 'c_5', email: 'sarah.j@bouncedomain.com', status: 'Invalid', risk: 'High', domain: 'bouncedomain.com', isRole: false, isDisposable: false, lastVerified: '1 hour ago' },
        ];
        resolve(contacts);
      }, 600);
    });
  },

  getDashboardData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          kpis: {
            validationScore: 88,
            validEmails: 39784,
            invalidEmails: 2150,
            riskyEmails: 3276,
            disposableEmails: 845,
            spamTrapRisk: 'Low'
          },
          distribution: [
            { name: 'Valid', value: 39784 },
            { name: 'Risky (Catch-All)', value: 2431 },
            { name: 'Invalid', value: 2150 },
            { name: 'Disposable', value: 845 }
          ],
          funnelData: [
            { stage: 'Total Uploaded', value: 45210 },
            { stage: 'Syntax Valid', value: 44900 },
            { stage: 'MX Valid', value: 43200 },
            { stage: 'Mailbox Exist', value: 40500 },
            { stage: 'Safe to Send', value: 39784 }
          ],
          domainQuality: [
            { domain: 'gmail.com', valid: 85, invalid: 5, risky: 10 },
            { domain: 'yahoo.com', valid: 70, invalid: 15, risky: 15 },
            { domain: 'corporate', valid: 92, invalid: 3, risky: 5 }
          ]
        });
      }, 800);
    });
  },

  getContactDetails: async (contactId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: contactId,
          profile: {
            email: contactId === 'c_1' ? 'john.smith@acme-corp.com' : contactId === 'c_2' ? 'admin@startup-hub.io' : 'fakeuser123@tempmail.org',
            status: contactId === 'c_1' ? 'Valid' : contactId === 'c_2' ? 'Risky' : 'Invalid',
            riskScore: contactId === 'c_1' ? 98 : contactId === 'c_2' ? 65 : 12,
            recommendation: contactId === 'c_1' ? 'Safe to Send' : contactId === 'c_2' ? 'Monitor Engagement' : 'Suppress Immediately'
          },
          healthBreakdown: {
            syntax: { status: 'Pass', score: 100, insight: 'Email format is RFC compliant.' },
            mxRecord: { status: 'Pass', score: 100, insight: 'Mail server is configured and accepting connections.' },
            mailbox: { status: contactId === 'c_1' ? 'Pass' : contactId === 'c_2' ? 'Catch-All' : 'Fail', score: contactId === 'c_1' ? 100 : 50, insight: contactId === 'c_1' ? 'Mailbox exists and is active.' : 'Domain accepts all emails. Bounce risk exists.' },
            disposable: { status: contactId === 'c_3' ? 'Fail' : 'Pass', score: contactId === 'c_3' ? 0 : 100, insight: contactId === 'c_3' ? 'Known temporary email provider detected.' : 'Not a disposable email address.' },
            roleAccount: { status: contactId === 'c_2' ? 'Warning' : 'Pass', score: contactId === 'c_2' ? 60 : 100, insight: contactId === 'c_2' ? 'Generic role account (admin@). High chance of low engagement.' : 'Personalized mailbox detected.' }
          },
          domainIntelligence: {
            domain: contactId === 'c_1' ? 'acme-corp.com' : 'startup-hub.io',
            health: contactId === 'c_1' ? 'Excellent' : 'Fair',
            age: '5+ years',
            spf: 'Configured',
            dkim: 'Configured',
            dmarc: 'p=reject',
            deliverability: contactId === 'c_1' ? 'High' : 'Medium'
          },
          crossModule: {
            leadScoring: contactId === 'c_1' ? 'Hot Lead (Score 92)' : 'Cold Lead',
            bounceAnalysis: contactId === 'c_3' ? 'Previous Hard Bounce Recorded' : 'No prior bounces',
            compliance: contactId === 'c_1' ? 'Double Opt-in Verified' : 'Pending Consent',
            smtp: 'No domain throttling detected'
          },
          copilot: {
            health: contactId === 'c_1' ? 'Excellent' : contactId === 'c_2' ? 'Fair' : 'Critical',
            quality: contactId === 'c_1' ? 'Tier 1' : 'Tier 3',
            bounceReduction: '4.2%',
            inboxImprovement: '12%',
            confidence: '99%',
            summary: contactId === 'c_1' ? 'This contact has passed all hygiene checks and represents an ideal target.' : 'This contact triggered multiple risk indicators. Removal is strongly advised to protect sender reputation.',
            recommendations: [
              { id: 'rec_1', priority: contactId === 'c_1' ? 'Low' : 'High', text: contactId === 'c_1' ? 'Add to VIP Nurture sequence.' : 'Suppress contact from all active campaigns.', action: contactId === 'c_1' ? 'Add to Sequence' : 'Suppress Contact' },
              { id: 'rec_2', priority: 'Medium', text: 'Generate detailed domain health report.', action: 'Export Report' }
            ]
          }
        });
      }, 600);
    });
  }
};
