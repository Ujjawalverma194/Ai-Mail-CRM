const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockPersonalizationService = {
  getContacts: async () => {
    await delay(300);
    return [
      { id: 1, FirstName: 'John', LastName: 'Smith', Company: 'Acme Corp', JobTitle: 'CEO', City: 'New York', Industry: 'Tech' },
      { id: 2, FirstName: 'Sarah', LastName: 'Johnson', Company: 'Globex', JobTitle: 'VP Sales', City: 'London', Industry: 'Finance' },
      { id: 3, FirstName: 'Rahul', LastName: 'Sharma', Company: 'Stark Ind.', JobTitle: 'Engineer', City: 'Mumbai', Industry: 'Aerospace' },
      { id: 4, FirstName: 'Emily', LastName: 'Brown', Company: 'Wayne Ent', JobTitle: 'Director', City: 'Gotham', Industry: 'Security' },
      { id: 5, FirstName: 'Michael', LastName: 'Lee', Company: 'Umbrella', JobTitle: 'Researcher', City: 'Raccoon City', Industry: 'Biotech' }
    ];
  },

  getVariables: async () => {
    return [
      { category: 'Contact Fields', items: ['{{FirstName}}', '{{LastName}}', '{{JobTitle}}', '{{Email}}', '{{Phone}}'] },
      { category: 'Company Fields', items: ['{{Company}}', '{{Industry}}', '{{Website}}', '{{City}}', '{{Country}}'] },
      { category: 'Custom Fields', items: ['{{RecentPurchase}}', '{{RenewalDate}}', '{{AccountManager}}'] }
    ];
  },

  analyzeEmail: async (content, contact) => {
    await delay(800);
    
    let score = 85;
    let missingVariables = [];
    let recommendations = [];
    let validations = [];

    // Validation: Check for unmapped variables in the current contact
    const regex = /\{\{(.*?)\}\}/g;
    let match;
    const usedVars = new Set();
    
    while ((match = regex.exec(content)) !== null) {
      const varName = match[1];
      usedVars.add(varName);
      
      if (contact && !contact[varName]) {
        missingVariables.push(varName);
        validations.push({
          type: 'danger',
          message: `Missing fallback for {{${varName}}} (Empty for ${contact.FirstName || 'this contact'})`
        });
      }
    }

    if (!usedVars.has('FirstName')) {
      score -= 15;
      recommendations.push({
        text: 'Replace generic greeting with recipient name for better engagement.',
        action: 'ADD_FIRST_NAME'
      });
    }

    if (!usedVars.has('Company')) {
      score -= 10;
      recommendations.push({
        text: 'Add the company name to show deeper research.',
        action: 'ADD_COMPANY'
      });
    }

    if (missingVariables.length > 0) {
      score -= (missingVariables.length * 5);
    }

    if (score < 40) score = 40; // Floor

    let grade = 'A';
    if (score < 90) grade = 'B';
    if (score < 80) grade = 'C';
    if (score < 60) grade = 'D';

    return {
      overallScore: score,
      letterGrade: grade,
      improvementPotential: 100 - score,
      readabilityScore: 92,
      tone: 'Professional',
      validations,
      recommendations,
      stats: {
        totalVariables: usedVars.size,
        missingData: missingVariables.length
      }
    };
  },

  generateAIAction: async (actionType, content) => {
    await delay(1200);
    
    switch(actionType) {
      case 'GENERATE_GREETING':
        return `Hi {{FirstName}},\n\nI noticed the great work you're doing at {{Company}}, and I had to reach out.\n\n` + content.replace(/^.*?(?=\n\n|\r\n\r\n|$)/s, '');
      case 'SHORTEN':
        return content.substring(0, Math.floor(content.length * 0.7)) + '... Let me know what you think!';
      case 'FRIENDLY_TONE':
        return `Hey {{FirstName}}!\n\nHope you're having an awesome week at {{Company}}! ` + content;
      case 'ADD_FIRST_NAME':
        return content.replace(/^(Hi|Hello|Hey)(?: there|)?/i, '$1 {{FirstName}}');
      case 'ADD_COMPANY':
        return content + `\n\nP.S. I really love the recent updates from {{Company}}!`;
      default:
        return content;
    }
  }
};
