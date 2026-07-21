const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAutoReplyService = {
  getConversations: async () => {
    await delay(300);
    return [
      { id: 't1', subject: 'Inquiry about Enterprise Pricing', sender: 'Sarah Jenkins', role: 'CTO @ Globex', category: 'Sales', unread: true, priority: 'High', date: '10:45 AM', preview: 'We are evaluating your CRM platform for our global team...' },
      { id: 't2', subject: 'Bug with Analytics Export', sender: 'David Miller', role: 'Data Analyst @ Acme', category: 'Support', unread: false, priority: 'Medium', date: 'Yesterday', preview: 'When I export the Q3 report, the CSV columns are misaligned...' },
      { id: 't3', subject: 'Meeting Request: Q4 Planning', sender: 'Emily Brown', role: 'VP Marketing @ Stark Ind', category: 'Meeting', unread: true, priority: 'High', date: 'Monday', preview: 'Can we schedule a 30-min call next week to discuss...' },
      { id: 't4', subject: 'Re: Follow up on proposal', sender: 'Michael Lee', role: 'Procurement', category: 'Follow-up', unread: false, priority: 'Low', date: 'Last Week', preview: 'I received the deck, just need to run it by finance...' },
    ];
  },

  getThreadContext: async (threadId) => {
    await delay(500);
    
    // Simulate fetching CRM context and the full thread based on ID
    let thread = [];
    let context = {};

    if (threadId === 't1') {
      thread = [
        { id: 'm1', sender: 'Sarah Jenkins', time: 'Today, 10:45 AM', content: 'Hi Team,\n\nWe are evaluating your CRM platform for our global sales team (approx 450 seats). Before we proceed to a demo, I need to understand your enterprise pricing tiers and whether you offer dedicated account management.\n\nAlso, do you integrate with Salesforce out-of-the-box?\n\nBest,\nSarah' }
      ];
      context = { customerName: 'Sarah Jenkins', company: 'Globex Corp', leadScore: 92, accountStatus: 'Hot Lead', recentCampaign: 'Q3 Enterprise Nurture', history: 'Attended Webinar last week' };
    } else if (threadId === 't2') {
      thread = [
        { id: 'm1', sender: 'David Miller', time: 'Yesterday, 2:15 PM', content: 'Hello,\n\nWhen I export the Q3 analytics report from the dashboard, the CSV columns for "Open Rate" and "CTR" are completely misaligned. It is making our reporting impossible right now.\n\nPlease fix this ASAP.\n\nDavid' }
      ];
      context = { customerName: 'David Miller', company: 'Acme Corp', leadScore: 45, accountStatus: 'Active Customer', recentCampaign: 'None', history: '3 Support Tickets this month' };
    } else {
      thread = [
        { id: 'm1', sender: 'Emily Brown', time: 'Monday, 9:00 AM', content: 'Can we schedule a 30-min call next week to discuss the Q4 contract renewal? I have some questions about adding the AI Suite to our plan.\n\nEmily' }
      ];
      context = { customerName: 'Emily Brown', company: 'Stark Industries', leadScore: 88, accountStatus: 'VIP Customer', recentCampaign: 'AI Suite Upsell', history: 'Customer for 3 years' };
    }

    // Generate initial AI variants
    let variants = [];
    if (threadId === 't1') {
      variants = {
        'Professional': 'Hi Sarah,\n\nThank you for reaching out. We would be thrilled to support Globex Corp\'s global sales team.\n\nFor an organization of your size (450 seats), we offer custom enterprise pricing which includes a dedicated Technical Account Manager to ensure a smooth deployment. Additionally, we provide a robust, out-of-the-box bi-directional sync with Salesforce.\n\nWould you have 15 minutes next Tuesday for a brief introductory call to discuss your specific requirements?\n\nBest regards,\n[Your Name]',
        'Friendly': 'Hi Sarah! 👋\n\nThanks for considering us for Globex! We\'d love to help your team of 450 scale up.\n\nYes, we absolutely offer dedicated account management for our enterprise plans, and our Salesforce integration works right out of the box!\n\nAre you free sometime next week for a quick chat to go over pricing options?\n\nCheers,\n[Your Name]',
        'Concise': 'Hi Sarah,\n\nThanks for your interest. \n- Pricing: We offer custom enterprise tiers for 400+ seats.\n- Support: Yes, a dedicated Account Manager is included.\n- Integrations: Yes, native Salesforce integration is available.\n\nLet me know if you have time next week for a 15-minute intro call.\n\nBest,\n[Your Name]'
      };
    } else {
      variants = {
        'Professional': 'Hello,\n\nThank you for contacting support. We have received your request and our engineering team is currently investigating the issue. We will update you shortly.\n\nBest regards,\n[Your Name]',
        'Friendly': 'Hi there!\n\nThanks for reaching out! We\'re looking into this right now and will get back to you as soon as we have an update.\n\nBest,\n[Your Name]',
        'Concise': 'Hi, investigating this now. Will update soon. Thanks, [Your Name]'
      };
    }

    return {
      thread,
      context,
      variants,
      metrics: {
        tone: 'Professional',
        empathyScore: 85,
        clarityScore: 92,
        responseLength: 'Optimal',
        predictedEngagement: 78
      },
      recommendations: [
        { text: 'Add a calendar link to streamline scheduling.', action: 'ADD_CALENDAR' },
        { text: 'Acknowledge the company size (450 seats) specifically.', action: 'ACKNOWLEDGE_CONTEXT' }
      ]
    };
  },

  applyAction: async (action, currentText) => {
    await delay(1000);
    switch (action) {
      case 'SHORTEN':
        return currentText.split('\n').filter(line => line.length > 20).join('\n\n') + '\n\nBest,\n[Your Name]';
      case 'EXPAND':
        return currentText + '\n\nFurthermore, our platform is designed specifically with enterprise scale in mind, ensuring 99.9% uptime and SOC2 compliance.';
      case 'TRANSLATE_ES':
        return 'Hola,\n\nGracias por su interés. Estaremos encantados de ayudarle con sus necesidades empresariales.\n\nSaludos,\n[Your Name]';
      case 'ADD_CALENDAR':
        return currentText.replace('next week for a brief introductory call', 'next week? Feel free to book a time here: [Calendar Link]');
      default:
        return currentText;
    }
  }
};
