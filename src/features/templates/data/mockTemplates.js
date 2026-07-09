export const TEMPLATE_CATEGORIES = [
  'All',
  'Welcome Email',
  'Newsletter',
  'Promotional',
  'Abandoned Cart',
  'Product Launch',
  'Follow Up',
  'Event Invitation',
  'Thank You',
  'Birthday',
  'Holiday',
  'Transactional'
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'most_used', label: 'Most Used' },
  { value: 'recently_updated', label: 'Recently Updated' }
];

const generateTemplates = () => {
  const templates = [];
  const categories = TEMPLATE_CATEGORIES.filter(c => c !== 'All');

  // Generate 30 templates
  for (let i = 1; i <= 30; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    templates.push({
      id: "tpl-" + i,
      name: category + " Template " + i,
      description: "A professional and high-converting " + category.toLowerCase() + " template designed for maximum engagement.",
      category: category,
      subject: "Your " + category + " is here!",
      previewText: "Don't miss out on this exciting update...",
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
      updatedAt: new Date(Date.now() - Math.floor(Math.random() * 5000000000)).toISOString(),
      isFavorite: Math.random() > 0.8,
      usageCount: Math.floor(Math.random() * 5000),
      // Mock visual layout structure instead of raw HTML
      layout: {
        bgColor: "#ffffff",
        textColor: "#333333",
        hasHeader: true,
        hasFooter: true,
        sections: [
          { type: 'image', content: 'placeholder.jpg' },
          { type: 'heading', content: 'Main Headline Here' },
          { type: 'text', content: 'Lorem ipsum dolor sit amet.' },
          { type: 'button', content: 'Call to Action' }
        ]
      }
    });
  }

  // Add some specific curated ones to make it look realistic
  templates[0] = {
    ...templates[0],
    name: 'SaaS Onboarding Day 1',
    category: 'Welcome Email',
    isFavorite: true,
    usageCount: 12450
  };
  templates[1] = {
    ...templates[1],
    name: 'Black Friday Mega Sale',
    category: 'Promotional',
    usageCount: 45000
  };
  templates[2] = {
    ...templates[2],
    name: 'Monthly Digest Vol. 42',
    category: 'Newsletter',
    isFavorite: true,
    usageCount: 8900
  };

  return templates;
};

export const mockTemplates = generateTemplates();
