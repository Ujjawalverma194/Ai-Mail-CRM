const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockCampaignBuilderService = {
  // Mock orchestrator readiness
  getCampaignReadiness: async () => {
    await delay(600);
    return {
      overallReadiness: 85,
      estimatedSuccess: 'High',
      launchConfidence: 'Ready for final review',
      forecast: {
        openRate: '34.2%',
        ctr: '4.8%',
        replyRate: '1.2%',
        bounceRate: '0.8%',
        inboxPlacement: '98%',
        conversions: '420',
        revenueEstimate: '$14,500'
      },
      infrastructure: {
        deliverabilityScore: 92,
        complianceScore: 100,
        spamRisk: 'Low',
        audienceQuality: 'Excellent',
        smtpHealth: 'Healthy'
      },
      recommendations: [
        {
          id: 'rec_1',
          type: 'Personalization',
          title: 'Improve personalization',
          description: '30% of contacts lack "Company Name" data. Use fallback vars.',
          priority: 'Medium',
          impact: '+2% CTR'
        },
        {
          id: 'rec_2',
          type: 'Deliverability',
          title: 'Clean contact list',
          description: '14 contacts have invalid emails from previous campaigns.',
          priority: 'High',
          impact: '-0.5% Bounce Rate'
        },
        {
          id: 'rec_3',
          type: 'Optimization',
          title: 'Optimize subject line',
          description: 'Subject line is 4 characters too long for mobile devices.',
          priority: 'Low',
          impact: '+1% Open Rate'
        }
      ]
    };
  },

  // Steps data for the workflow canvas
  getStepsData: async () => {
    await delay(300);
    return [
      {
        id: 1,
        title: 'Campaign Details',
        status: 'completed',
        data: {
          name: 'Q3 Enterprise Software Launch',
          objective: 'Lead Generation',
          sender: 'Alex from Acme <alex@acme.com>',
          tags: ['B2B', 'Q3', 'Software']
        }
      },
      {
        id: 2,
        title: 'Audience Selection',
        status: 'completed',
        data: {
          segmentName: 'Enterprise SaaS Decision Makers',
          totalContacts: 14250,
          activeContacts: 13900,
          qualityScore: 94
        }
      },
      {
        id: 3,
        title: 'AI Content Generation',
        status: 'completed',
        data: {
          subjectLine: 'Revolutionize Your Q3 Workflow with Acme',
          previewText: 'See how top enterprises are saving 40 hours a week.',
          tone: 'Professional & Persuasive',
          bodyLength: 'Short (120 words)'
        }
      },
      {
        id: 4,
        title: 'Personalization',
        status: 'completed',
        data: {
          variablesUsed: ['firstName', 'companyName', 'industry'],
          dynamicBlocks: 2,
          personalizationScore: 88
        }
      },
      {
        id: 5,
        title: 'Email Validation',
        status: 'completed',
        data: {
          validEmails: 13850,
          invalidEmails: 50,
          catchAll: 100,
          validationScore: 99
        }
      },
      {
        id: 6,
        title: 'Spam Analysis',
        status: 'completed',
        data: {
          spamScore: 1.2,
          riskLevel: 'Low',
          wordsFlagged: 0
        }
      },
      {
        id: 7,
        title: 'Inbox Prediction',
        status: 'completed',
        data: {
          primaryTab: '92%',
          promotionsTab: '6%',
          spamFolder: '2%',
          overallPlacement: 'Excellent'
        }
      },
      {
        id: 8,
        title: 'Compliance Review',
        status: 'completed',
        data: {
          canSpam: 'Passed',
          gdpr: 'Passed',
          unsubscribeLink: 'Present',
          complianceScore: 100
        }
      },
      {
        id: 9,
        title: 'Deliverability Check',
        status: 'completed',
        data: {
          smtpStatus: 'Optimal',
          warmupStatus: 'Completed',
          sendingIP: '192.168.1.1 (Dedicated)'
        }
      },
      {
        id: 10,
        title: 'Final Review',
        status: 'active',
        data: {}
      },
      {
        id: 11,
        title: 'Launch',
        status: 'pending',
        data: {}
      }
    ];
  },
  
  applyRecommendation: async (id) => {
    await delay(800);
    return { success: true };
  }
};
