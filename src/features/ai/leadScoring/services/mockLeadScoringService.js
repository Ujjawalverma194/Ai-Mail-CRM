export const mockLeadScoringService = {
  getLeadLists: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 'all_leads', name: 'All Active Leads', count: 1245 },
          { id: 'hot_leads', name: 'Hot Leads', count: 184 },
          { id: 'warm_leads', name: 'Warm Leads', count: 420 },
          { id: 'cold_leads', name: 'Cold Leads', count: 641 },
        ]);
      }, 500);
    });
  },

  getLeads: async (listId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const leads = [
          { id: 'lead_1', name: 'Sarah Jenkins', company: 'Acme Corp', role: 'VP Marketing', score: 92, intent: 'High', status: 'Hot' },
          { id: 'lead_2', name: 'Michael Chang', company: 'TechFlow', role: 'CTO', score: 88, intent: 'High', status: 'Hot' },
          { id: 'lead_3', name: 'Emma Watson', company: 'Global Retail', role: 'Director', score: 65, intent: 'Medium', status: 'Warm' },
          { id: 'lead_4', name: 'David Smith', company: 'FinanceHub', role: 'Manager', score: 34, intent: 'Low', status: 'Cold' },
        ];
        resolve(leads);
      }, 600);
    });
  },

  getDashboardData: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          kpis: {
            avgScore: 68,
            hotLeads: 184,
            salesReady: 42,
            convProb: 76,
            revenuePotential: '$1.2M'
          },
          scoreDistribution: [
            { range: '0-20', count: 150 },
            { range: '21-40', count: 320 },
            { range: '41-60', count: 450 },
            { range: '61-80', count: 210 },
            { range: '81-100', count: 115 }
          ],
          funnelData: [
            { stage: 'Awareness', value: 1245 },
            { stage: 'Interest', value: 850 },
            { stage: 'Consideration', value: 420 },
            { stage: 'Intent', value: 184 },
            { stage: 'Sales Ready', value: 42 }
          ],
          industryBreakdown: [
            { name: 'Technology', value: 45 },
            { name: 'Finance', value: 25 },
            { name: 'Healthcare', value: 20 },
            { name: 'Retail', value: 10 }
          ],
          leaderboard: [
            { id: 1, name: 'Acme Corp Expansion', lead: 'Sarah Jenkins', intent: 98, potential: '$120k', score: 92 },
            { id: 2, name: 'TechFlow Enterprise', lead: 'Michael Chang', intent: 95, potential: '$95k', score: 88 },
            { id: 3, name: 'CloudSync Migration', lead: 'Alex Mercer', intent: 89, potential: '$150k', score: 85 }
          ]
        });
      }, 800);
    });
  },

  getLeadDetails: async (leadId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: leadId,
          profile: {
            name: leadId === 'lead_1' ? 'Sarah Jenkins' : 'Michael Chang',
            company: leadId === 'lead_1' ? 'Acme Corp' : 'TechFlow',
            role: leadId === 'lead_1' ? 'VP Marketing' : 'CTO',
            industry: 'Technology',
            source: 'Inbound - Webinar',
            stage: 'Sales Qualified Lead',
            avatar: `https://i.pravatar.cc/150?u=${leadId}`
          },
          stats: {
            webVisits: 14,
            emailOpens: 8,
            emailClicks: 5,
            meetings: 1
          },
          scores: {
            total: leadId === 'lead_1' ? 92 : 88,
            engagement: { score: 95, insight: 'Highly engaged with recent product update emails.' },
            behavior: { score: 88, insight: 'Visited pricing page 3 times this week.' },
            companyFit: { score: 98, insight: 'Enterprise tier target matching Ideal Customer Profile.' },
            intent: { score: 92, insight: 'Downloaded ROI calculator and technical whitepaper.' }
          },
          intentSignals: [
            { id: 1, signal: 'Pricing Page Visit', time: '2 hours ago', strength: 'High' },
            { id: 2, signal: 'Webinar Attendance', time: '1 day ago', strength: 'High' },
            { id: 3, signal: 'Email Link Click', time: '2 days ago', strength: 'Medium' }
          ],
          crossModule: {
            segmentation: 'Enterprise Decision Makers (High Value)',
            personalization: 'High responsiveness to technical ROI messaging',
            inbox: 'Deliverability Confidence: 99%',
            compliance: 'Double Opt-In Verified. GDPR Compliant.'
          },
          copilot: {
            health: 'Excellent',
            buyingIntent: 'Very High',
            readiness: 'Sales Ready',
            riskLevel: 'Low',
            closeProbability: '85%',
            expectedRevenue: '$120,000',
            recommendations: [
              { id: 'rec_1', priority: 'High', text: 'Lead visited pricing page 3 times. Schedule a demo immediately.', action: 'Assign to SDR' },
              { id: 'rec_2', priority: 'Medium', text: 'Generate customized enterprise proposal email.', action: 'Draft Email' }
            ]
          }
        });
      }, 600);
    });
  }
};
