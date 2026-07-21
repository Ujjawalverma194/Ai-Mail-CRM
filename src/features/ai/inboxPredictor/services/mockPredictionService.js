const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockPredictionService = {
  runPrediction: async (campaignData) => {
    // Simulate AI analysis delay for timeline
    await delay(3500);

    const subject = (campaignData.subject || '').toLowerCase();
    const content = (campaignData.content || '').toLowerCase();
    
    const isSpammy = subject.includes('free') || subject.includes('$$$') || content.includes('buy now');
    const isShort = subject.length > 0 && subject.length < 15;
    
    let primaryScore = 92;
    let risk = 'Low';
    
    if (isSpammy) {
      primaryScore = 24;
      risk = 'Critical';
    } else if (isShort) {
      primaryScore = 65;
      risk = 'Moderate';
    }

    const baseData = {
      overallScore: primaryScore,
      timestamp: new Date().toISOString(),
      campaignName: campaignData.subject || 'Untitled Campaign',
      
      summary: {
        overallRisk: risk,
        biggestStrength: isSpammy ? 'Authentication (SPF/DKIM)' : 'Content Readability',
        biggestWeakness: isSpammy ? 'High Spam Keyword Density' : (isShort ? 'Subject Line Length' : 'None detected'),
        estimatedIncrease: isSpammy ? '+68% (if fixed)' : '+2%',
        readyStatus: primaryScore > 70 ? 'Ready to Send' : 'Action Required'
      },

      providers: [
        {
          name: 'Gmail',
          inbox: primaryScore,
          spam: isSpammy ? 60 : 5,
          promotions: isSpammy ? 16 : 12,
          confidence: 96,
          status: primaryScore > 70 ? 'Optimal' : 'High Risk',
          recommendation: isSpammy ? 'Remove promotional triggers.' : 'Google Postmaster shows high trust.'
        },
        {
          name: 'Outlook',
          inbox: primaryScore - 3,
          spam: isSpammy ? 70 : 8,
          promotions: 0,
          confidence: 94,
          status: primaryScore > 70 ? 'Optimal' : 'High Risk',
          recommendation: isSpammy ? 'SNDS reports elevated risk.' : 'SNDS status is green.'
        },
        {
          name: 'Yahoo',
          inbox: primaryScore + 2,
          spam: isSpammy ? 55 : 4,
          promotions: 0,
          confidence: 92,
          status: primaryScore > 70 ? 'Optimal' : 'Warning',
          recommendation: 'Bulk sender guidelines met.'
        },
        {
          name: 'Apple Mail',
          inbox: primaryScore + 5,
          spam: isSpammy ? 40 : 2,
          promotions: 0,
          confidence: 88,
          status: 'Optimal',
          recommendation: 'Privacy protection active.'
        }
      ],

      breakdown: [
        {
          name: 'Authentication',
          score: 100,
          color: 'var(--color-success)',
          reason: 'SPF and DKIM correctly configured. DMARC validation successful.'
        },
        {
          name: 'Content Quality',
          score: isSpammy ? 30 : 94,
          color: isSpammy ? 'var(--color-danger)' : 'var(--color-success)',
          reason: isSpammy ? 'Multiple promotional keywords detected.' : 'Excellent readability. CTA placement is balanced.'
        },
        {
          name: 'Domain Reputation',
          score: 98,
          color: 'var(--color-success)',
          reason: 'No blocklist hits. Domain age and sending volume are trusted.'
        },
        {
          name: 'Spam Risk',
          score: isSpammy ? 85 : 5,
          color: isSpammy ? 'var(--color-danger)' : 'var(--color-success)',
          reason: isSpammy ? 'Subject line contains common spam triggers (e.g., "FREE").' : 'Low risk. Text-to-image ratio is standard.'
        },
        {
          name: 'HTML Structure',
          score: 95,
          color: 'var(--color-success)',
          reason: 'Clean HTML markup without broken tags or excessive inline styling.'
        },
        {
          name: 'Readability',
          score: 88,
          color: 'var(--color-success)',
          reason: 'Content is scannable and uses accessible vocabulary.'
        }
      ],
      
      distribution: [
        { name: 'Primary Inbox', value: primaryScore, fill: 'var(--color-success)' },
        { name: 'Promotions', value: isSpammy ? 20 : 10, fill: 'var(--color-primary)' },
        { name: 'Spam Folder', value: isSpammy ? 56 : 2, fill: 'var(--color-danger)' }
      ],

      recommendations: []
    };

    if (isSpammy) {
      baseData.recommendations.push({ 
        type: 'danger', 
        text: 'High risk: Spam trigger words detected. Let AI rewrite for compliance.',
        actionType: 'FIX_CONTENT' 
      });
    } 
    
    if (isShort) {
      baseData.recommendations.push({ 
        type: 'warning', 
        text: 'Subject line is too short. AI can expand it for better engagement.',
        actionType: 'FIX_SUBJECT' 
      });
    }

    if (!isSpammy && !isShort) {
      baseData.recommendations.push({ type: 'success', text: 'Subject line and content are fully optimized.', actionType: null });
    }

    return baseData;
  }
};
