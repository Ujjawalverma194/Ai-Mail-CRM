export const CONTACT_STATUSES = ['Active', 'Inactive', 'Bounced', 'Unsubscribed'];
export const CONTACT_TAGS = ['VIP', 'Lead', 'Customer', 'Churn Risk', 'Partner', 'Cold'];

const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
const companies = ['Acme Corp', 'Stark Industries', 'Wayne Enterprises', 'Globex', 'Soylent', 'Initech', 'Umbrella Corp', 'Cyberdyne', 'Massive Dynamic', 'Hooli'];

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomItem = (arr) => arr[getRandomInt(0, arr.length - 1)];

const generateContacts = (count) => {
  const contacts = [];
  for (let i = 1; i <= count; i++) {
    const fn = getRandomItem(firstNames);
    const ln = getRandomItem(lastNames);
    const company = getRandomItem(companies);
    const domain = company.toLowerCase().replace(/ /g, '') + '.com';
    const email = fn.toLowerCase() + '.' + ln.toLowerCase() + '@' + domain;
    
    // Pick 1 to 3 random unique tags
    const numTags = getRandomInt(1, 3);
    const tags = [];
    while (tags.length < numTags) {
      const tag = getRandomItem(CONTACT_TAGS);
      if (!tags.includes(tag)) tags.push(tag);
    }

    const date = new Date(Date.now() - getRandomInt(0, 10000000000));

    contacts.push({
      id: "C-" + i.toString().padStart(4, '0'),
      firstName: fn,
      lastName: ln,
      name: fn + " " + ln,
      email: email,
      phone: "+1 (555) " + getRandomInt(100, 999) + "-" + getRandomInt(1000, 9999),
      company: company,
      jobTitle: getRandomItem(['CEO', 'Marketing Manager', 'Software Engineer', 'Sales Director', 'Designer', 'Product Manager']),
      tags: tags,
      status: getRandomItem(CONTACT_STATUSES),
      lastActivity: new Date(date.getTime() + getRandomInt(1000000, 50000000)).toISOString().split('T')[0],
      createdAt: date.toISOString().split('T')[0],
      avatar: "https://i.pravatar.cc/150?u=" + email
    });
  }
  return contacts;
};

export const mockContacts = generateContacts(100);
