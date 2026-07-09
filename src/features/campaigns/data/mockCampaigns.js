export const CAMPAIGN_STATUSES = ['Draft', 'Scheduled', 'Running', 'Completed', 'Paused', 'Archived'];

const campaignNames = [
  'Q1 Product Update', 'Q2 Product Update', 'Q3 Product Update', 'Q4 Product Update',
  'Black Friday Promo', 'Cyber Monday Deals', 'Summer Sale', 'Winter Clearance',
  'Welcome Series - Day 1', 'Welcome Series - Day 3', 'Welcome Series - Day 7',
  'Churn Prevention Flow', 'Cart Abandonment', 'Newsletter - January', 'Newsletter - February',
  'Feature Release: AI Writer', 'Feature Release: Analytics', 'Webinar Invite', 'Event Follow-up'
];
const audiences = ['All Customers', 'Inactive Users', 'New Signups', 'VIPs', 'Risk Group', 'Newsletter Subscribers'];
const owners = ['John Doe', 'Sarah Smith', 'Michael Jones', 'Jessica Williams'];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomItem = (arr) => arr[getRandomInt(0, arr.length - 1)];

const generateCampaigns = (count) => {
  const campaigns = [];
  for (let i = 1; i <= count; i++) {
    const status = getRandomItem(CAMPAIGN_STATUSES);
    const audience = getRandomItem(audiences);
    const audienceSize = getRandomInt(100, 25000);
    const emailsSent = status === 'Completed' || status === 'Running' ? getRandomInt(50, audienceSize) : 0;
    
    // Generate realistic metrics
    const openRate = emailsSent > 0 ? (getRandomInt(150, 650) / 10).toFixed(1) : 0;
    const clickRate = emailsSent > 0 ? (getRandomInt(10, 120) / 10).toFixed(1) : 0;

    const dateOffset = getRandomInt(-100, 30);
    const createdAt = new Date(Date.now() + dateOffset * 24 * 60 * 60 * 1000);
    
    let scheduledDate = null;
    if (status === 'Scheduled' || status === 'Running' || status === 'Completed') {
      scheduledDate = new Date(createdAt.getTime() + getRandomInt(1, 10) * 24 * 60 * 60 * 1000);
    }

    campaigns.push({
      id: "CAMP-" + i.toString().padStart(4, '0'),
      name: getRandomItem(campaignNames) + " " + i,
      subject: "Exciting news inside! \u2728",
      status: status,
      audience: audience,
      audienceSize: audienceSize,
      emailsSent: emailsSent,
      openRate: openRate,
      clickRate: clickRate,
      createdAt: createdAt.toISOString(),
      scheduledDate: scheduledDate ? scheduledDate.toISOString() : null,
      owner: getRandomItem(owners)
    });
  }
  
  // Sort by created descending
  return campaigns.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const mockCampaigns = generateCampaigns(50);
