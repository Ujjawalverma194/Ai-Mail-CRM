export const mockComplianceService = {
  getProfiles: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 'prof_1', name: 'Global Enterprise B2B', type: 'global', region: 'Worldwide', status: 'Active', score: 98 },
          { id: 'prof_2', name: 'EU E-Commerce Retail', type: 'regional', region: 'Europe', status: 'Active', score: 94 },
          { id: 'prof_3', name: 'US Financial Services', type: 'regulated', region: 'North America', status: 'Warning', score: 82 },
        ]);
      }, 600);
    });
  },

  getComplianceData: async (profileId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          overallScore: profileId === 'prof_3' ? 82 : 95,
          readiness: profileId === 'prof_3' ? 'Review Required' : 'Ready to Send',
          riskLevel: profileId === 'prof_3' ? 'Medium' : 'Low',
          kpis: {
            legal: { score: 100, status: 'Compliant' },
            accessibility: { score: 85, status: 'Warning' },
            authentication: { score: 100, status: 'Verified' },
            brand: { score: 92, status: 'Good' },
            privacy: { score: 100, status: 'Compliant' }
          },
          timeline: [
            { id: 1, step: 'Campaign Created', status: 'completed', time: '10:00 AM' },
            { id: 2, step: 'Compliance Scan', status: 'completed', time: '10:01 AM' },
            { id: 3, step: 'Accessibility Review', status: profileId === 'prof_3' ? 'warning' : 'completed', time: '10:02 AM' },
            { id: 4, step: 'Authentication Validation', status: 'completed', time: '10:03 AM' },
            { id: 5, step: 'Policy Verification', status: 'completed', time: '10:04 AM' },
            { id: 6, step: 'Ready For Sending', status: profileId === 'prof_3' ? 'pending' : 'completed', time: '--' }
          ],
          categories: [
            { id: 'can-spam', title: 'CAN-SPAM Act', status: 'Pass', score: 100, explanation: 'All requirements met including physical address and opt-out mechanism.' },
            { id: 'gdpr', title: 'GDPR Compliance', status: 'Pass', score: 100, explanation: 'Consent tracking and right to be forgotten correctly configured.' },
            { id: 'unsubscribe', title: 'Unsubscribe Link', status: 'Pass', score: 100, explanation: 'Clear and conspicuous unsubscribe link detected in footer.' },
            { id: 'privacy', title: 'Privacy Notice', status: 'Pass', score: 100, explanation: 'Link to current privacy policy included.' },
            { id: 'consent', title: 'Double Opt-In', status: 'Pass', score: 100, explanation: 'Audience segment verified as double opt-in.' }
          ],
          accessibility: [
            { id: 'contrast', name: 'Color Contrast', status: 'Fail', explanation: 'Footer text (#888888) on dark background (#222222) fails WCAG AA.', suggestion: 'Change footer text to #CCCCCC.' },
            { id: 'alt-text', name: 'Image Alt Text', status: 'Pass', explanation: 'All 4 images have descriptive alt text.', suggestion: null },
            { id: 'heading', name: 'Heading Structure', status: 'Pass', explanation: 'Logical H1 to H3 hierarchy.', suggestion: null },
            { id: 'buttons', name: 'Button Labels', status: 'Warning', explanation: 'Button "Click Here" is not descriptive.', suggestion: 'Change to "Download Report".' }
          ],
          authentication: [
            { id: 'spf', name: 'SPF Record', status: 'Pass', health: 'Healthy', explanation: 'Authorized IP matches SPF record.' },
            { id: 'dkim', name: 'DKIM Signature', status: 'Pass', health: 'Healthy', explanation: 'Cryptographic signature verified.' },
            { id: 'dmarc', name: 'DMARC Policy', status: 'Pass', health: 'Healthy', explanation: 'Policy is p=reject.' }
          ],
          trendData: [
            { name: 'Mon', score: 98, avg: 92 },
            { name: 'Tue', score: 97, avg: 92 },
            { name: 'Wed', score: 85, avg: 93 },
            { name: 'Thu', score: 92, avg: 93 },
            { name: 'Fri', score: 95, avg: 94 }
          ],
          distributionData: [
            { name: 'Legal', value: 35 },
            { name: 'Auth', value: 30 },
            { name: 'Brand', value: 20 },
            { name: 'Access', value: 15 }
          ],
          issues: [
            { id: 'iss_1', title: 'Low color contrast in footer', severity: 'Medium', category: 'Accessibility', status: 'Open', assigned: 'Design Team', resolved: false },
            { id: 'iss_2', title: 'Non-descriptive CTA button', severity: 'Low', category: 'Accessibility', status: 'Open', assigned: 'Copywriter', resolved: false },
            { id: 'iss_3', title: 'Missing regional disclosure', severity: 'High', category: 'Legal', status: 'Resolved', assigned: 'Legal Team', resolved: true }
          ],
          copilot: {
            criticalIssues: profileId === 'prof_3' ? 1 : 0,
            warnings: 2,
            confidenceScore: profileId === 'prof_3' ? 82 : 96,
            recommendations: [
              { id: 'rec_1', priority: 'High', text: 'Fix WCAG AA color contrast failure in footer.', improvement: '+5 Score', action: 'Auto-Fix Colors' },
              { id: 'rec_2', priority: 'Medium', text: 'Update "Click Here" CTA to descriptive text.', improvement: '+2 Score', action: 'Rewrite CTA' }
            ]
          }
        });
      }, 800);
    });
  }
};
