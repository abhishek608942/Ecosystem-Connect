export type Profile = {
  id: string;
  name: string;
  role: 'VC' | 'Startup' | 'Mentor' | 'Legal Expert' | 'Academician';
  company?: string;
  domain: string[];
  expertiseTags: string[];
  description: string;
  imageUrl: string; // Using Picsum, so always available
  contact?: string;
};

export const mockProfiles: Profile[] = [
  {
    id: '1',
    name: 'Alice Ventura',
    role: 'VC',
    company: 'Ventura Capital',
    domain: ['Fintech', 'SaaS'],
    expertiseTags: ['Seed Funding', 'Growth Strategy', 'Market Analysis'],
    description: 'Experienced VC focusing on early-stage disruptive technologies. Looking for passionate founders and scalable business models.',
    imageUrl: 'https://picsum.photos/seed/alice/300/300',
    contact: 'alice.ventura@example.com',
  },
  {
    id: '2',
    name: 'Innovatech Solutions',
    role: 'Startup',
    company: 'Innovatech',
    domain: ['AI', 'Healthcare'],
    expertiseTags: ['Machine Learning', 'Predictive Analytics', 'Telemedicine'],
    description: 'AI-powered platform revolutionizing patient diagnostics. Currently raising Series A to expand market reach and product features.',
    imageUrl: 'https://picsum.photos/seed/innovatech/300/300',
    contact: 'contact@innovatech.com',
  },
  {
    id: '3',
    name: 'Bob Mentorini',
    role: 'Mentor',
    company: 'Product Pro Mentors',
    domain: ['Product Management', 'Marketing'],
    expertiseTags: ['Go-to-market', 'User Acquisition', 'Agile Development'],
    description: 'Serial entrepreneur and product expert. Passionate about helping startups scale effectively and avoid common pitfalls.',
    imageUrl: 'https://picsum.photos/seed/bob/300/300',
    contact: 'bob.mentorini@example.com',
  },
  {
    id: '4',
    name: 'LegalEagle PPLC',
    role: 'Legal Expert',
    company: 'LegalEagle Law',
    domain: ['Corporate Law', 'IP Law'],
    expertiseTags: ['Startup Incorporation', 'Patent Filing', 'Term Sheets', 'Compliance'],
    description: 'Specialized legal services for startups, from incorporation to IP protection and regulatory compliance. Free initial consultation.',
    imageUrl: 'https://picsum.photos/seed/legaleagle/300/300',
    contact: 'info@legaleagle.com',
  },
  {
    id: '5',
    name: 'Dr. Eva Scholar',
    role: 'Academician',
    company: 'Tech University',
    domain: ['Computer Science', 'Ethics in AI'],
    expertiseTags: ['Research Collaboration', 'Tech Due Diligence', 'AI Policy'],
    description: 'Leading researcher in AI ethics and responsible innovation. Open to collaborations with industry for impactful projects.',
    imageUrl: 'https://picsum.photos/seed/eva/300/300',
    contact: 'eva.scholar@university.edu',
  },
  {
    id: '6',
    name: 'GreenFuture Ventures',
    role: 'VC',
    company: 'GreenFuture VC',
    domain: ['Sustainability', 'CleanTech'],
    expertiseTags: ['Impact Investing', 'Renewable Energy', 'Circular Economy'],
    description: 'Investing in startups that are building a sustainable future. Focus on pre-seed and seed stage companies.',
    imageUrl: 'https://picsum.photos/seed/greenfuture/300/300',
    contact: 'invest@greenfuture.vc',
  },
  {
    id: '7',
    name: 'CodeCrafters Inc.',
    role: 'Startup',
    company: 'CodeCrafters',
    domain: ['Developer Tools', 'DevOps'],
    expertiseTags: ['CI/CD', 'Cloud Infrastructure', 'Automation'],
    description: 'Building next-generation tools for developers to streamline workflows and improve productivity. Bootstrapped and profitable.',
    imageUrl: 'https://picsum.photos/seed/codecrafters/300/300',
    contact: 'hello@codecrafters.dev',
  },
  {
    id: '8',
    name: 'Mark Strategist',
    role: 'Mentor',
    company: 'Sales Growth Mentors',
    domain: ['Business Development', 'Sales'],
    expertiseTags: ['B2B Sales', 'Partnerships', 'International Expansion'],
    description: 'Seasoned sales leader with a track record of driving revenue growth for tech companies. Offering mentorship to ambitious founders.',
    imageUrl: 'https://picsum.photos/seed/mark/300/300',
    contact: 'mark.strategist@mentor.net',
  }
];
