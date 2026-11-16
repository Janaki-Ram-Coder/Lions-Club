export interface FVDGData {
  id: string;
  roleBadge: string;
  roleTitle: string;
  name: string;
  partnerName: string;
  partnerRole: string;
  location: string;
  club: string;
  district: string;
  image: string;
  theme: string;
  themeSubtitle: string;
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  bioP1: string;
  bioP2: string;
  bioP3: string;
  fullBioParagraphs: string[];
  features: {
    icon: 'heart' | 'star' | 'globe' | 'shield' | 'users' | 'handshake';
    label: string;
  }[];
  cabinetRoles: string[];
  awards: string[];
  milestones: {
    year: string;
    role: string;
    description: string;
  }[];
  directoryPage: string;
  personalHighlights: {
    title: string;
    description: string;
  }[];
}

export const FIRST_VICE_DISTRICT_GOVERNOR_2026_27: FVDGData = {
  id: 'lalitendu-satapathy',
  roleBadge: 'FIRST VICE DISTRICT GOVERNOR (2026-27)',
  roleTitle: 'First Vice District Governor 2026-27',
  name: 'Lion Er. Lalitendu Satapathy, MJF',
  partnerName: 'Lion Minakhi Mishra',
  partnerRole: 'Qualified Cost Accountant & President, Lions Club of Bhubaneswar Youth',
  location: 'Bhubaneswar, Odisha, India',
  club: 'Lions Club of Bhubaneswar Youth',
  district: 'District 322C4',
  image: '/images/First Vice District Governor.png',
  theme: 'Inclusive Growth, Value-Based Leadership, and Service with Dignity',
  themeSubtitle: 'Vision for Lionistic Year 2026-27',
  quote: 'A man of few words but deep action, inspiring everyone with humility, warmth, and unwavering commitment to Lionism.',
  quoteAuthor: 'Lion Er. Lalitendu Satapathy, MJF',
  quoteRole: 'First Vice District Governor (2026-27), District 322C4',
  bioP1:
    'A Visionary Leader, Distinguished Professional and Devoted Lion, Lion Lalitendu Satapathy is a fine embodiment of leadership, service, and integrity. A Mechanical Engineer by education and a successful entrepreneur in the construction industry, he has carved a niche for himself as a respected professional and inspiring community leader.',
  bioP2:
    'His tryst with Lionism began in 2007 with the Lions Club of Bhubaneswar Youth. Rising through the ranks, he served as Club President in 2015-16, Zone Chairperson twice, Region Chairperson, Cabinet Treasurer, Cabinet Secretary, and District GLT Coordinator twice, shaping leadership development and training across the district.',
  bioP3:
    'Outside Lionism, he is a passionate traveler who has visited all continents of the world and attended five ICC Cricket World Cup finals. He is ably supported by his wife, Lion Minakhi Mishra, a qualified Cost Accountant and President of Lions Club of Bhubaneswar Youth, continuing a proud family tradition of service and excellence.',
  fullBioParagraphs: [
    'A Visionary Leader, Distinguished Professional and Devoted Lion Lion Lalitendu Satapathy, the Second Vice District Governor of Lions District 322C4, is a fine embodiment of leadership, service, and integrity. A Mechanical Engineer by education and a successful entrepreneur in the construction industry, Lion Satapathy has carved a niche for himself as a respected professional and an inspiring community leader.',
    'His tryst with Lionism began in 2007, when he joined the Lions Club of Bhubaneswar Youth. A natural leader, he quickly rose through the ranks, serving as Club President in 2015-16, a tenure marked by impactful projects and strengthened camaraderie among members.',
    'From the year 2016-17, Lion Satapathy took on greater responsibilities within the District Cabinet, steadily building a track record of excellence in leadership and service. Over the years, he has successfully donned multiple leadership roles, including: Zone Chairperson (twice), Region Chairperson (RC), Cabinet Treasurer, Cabinet Secretary, and District GLT Coordinator (twice).',
    'His contribution to leadership development and training has been exceptional. Known for organizing high-quality orientation and training sessions, he has played a key role in preparing and mentoring the next generation of Lion leaders in the district. His approach to leadership is marked by inclusivity, clarity, and a deep commitment to values.',
    'A decorated Lion, Lion Lalitendu has been the proud recipient of numerous accolades, including: International Presidential Medal, Lion of the Year, Diamond Zone Chairperson, Diamond Region Chairperson, Diamond Cabinet Member Award, and Diamond Club President Award. In recognition of his unwavering commitment to the Lions movement and humanitarian causes, he became a Melvin Jones Fellow (MJF) in 2022, one of the highest honours in Lionism.',
    'Beyond his roles and responsibilities, Lion Satapathy is admired for his organizational skills, strategic thinking, and soft-spoken, amiable personality. He is known throughout the district for his liberal worldview, always open to diverse perspectives and encouraging of new ideas.',
    'Outside Lionism, he leads a vibrant personal life. A passionate traveller, he has visited all the continents of the world, enriching himself with cultural insights and global exposure. A cricket enthusiast to the core, he holds the rare distinction of having attended five ICC Cricket World Cup finals in different countries — a feat few can boast of!',
    'He is ably supported in every walk of life by his wife, Lion Minakhi Mishra, a qualified Cost Accountant, business partner, and a dedicated Lion leader, currently serving as the President of Lions Club of Bhubaneswar Youth.',
    'The couple\'s values of family, service, and excellence continue through their next generation. Their son, Shreeman Arvind, an alumnus of NIT and IIM, chose to return to Bhubaneswar from a flourishing corporate career to contribute to the family business. Their daughter-in-law, Shree Mahapatro, is an accomplished IT professional working in a multinational company, adding modernity and grace to the family\'s legacy.',
    'As Second Vice District Governor, Lion Lalitendu Satapathy brings with him a vision of inclusive growth, value-based leadership, and service with dignity. A man of few words but deep action, he continues to inspire everyone around him with his humility, warmth, and unwavering commitment to the cause of Lionism.',
  ],
  features: [
    {
      icon: 'shield',
      label: 'Melvin Jones Fellow (MJF 2022)',
    },
    {
      icon: 'heart',
      label: 'Mechanical Engineer & Construction Entrepreneur',
    },
    {
      icon: 'globe',
      label: 'Traveled All Continents & 5 ICC World Cup Finals',
    },
    {
      icon: 'users',
      label: 'Spouse: Lion Minakhi Mishra (Cost Accountant & Club President)',
    },
  ],
  cabinetRoles: [
    'First Vice District Governor (2026-27)',
    'District GLT Coordinator (Twice)',
    'Cabinet Secretary',
    'Cabinet Treasurer',
    'Region Chairperson (RC)',
    'Zone Chairperson (Twice)',
    'Club President (2015-16)',
  ],
  awards: [
    'International Presidential Medal',
    'Melvin Jones Fellow (MJF - 2022)',
    'Lion of the Year',
    'Diamond Zone Chairperson Award',
    'Diamond Region Chairperson Award',
    'Diamond Cabinet Member Award',
    'Diamond Club President Award',
  ],
  milestones: [
    {
      year: '2026 – 2027',
      role: 'First Vice District Governor (FVDG)',
      description: 'Guiding District 322C4 with a vision of inclusive growth, value-based leadership, and service with dignity.',
    },
    {
      year: '2022',
      role: 'Melvin Jones Fellow (MJF)',
      description: 'Conferred with one of the highest honours in Lionism in recognition of unwavering commitment to humanitarian causes.',
    },
    {
      year: 'Cabinet Years',
      role: 'District GLT Coordinator (Twice)',
      description: 'Pioneered high-quality training and orientation sessions, mentoring the next generation of Lion leaders.',
    },
    {
      year: 'Cabinet Years',
      role: 'Cabinet Secretary & Cabinet Treasurer',
      description: 'Provided exemplary administrative leadership and financial stewardship to the District Cabinet.',
    },
    {
      year: 'District Roles',
      role: 'Region Chairperson & Zone Chairperson (Twice)',
      description: 'Honored with Diamond Region Chairperson and Diamond Zone Chairperson accolades for grassroots excellence.',
    },
    {
      year: '2015 – 2016',
      role: 'President, Lions Club of Bhubaneswar Youth',
      description: 'Led a landmark tenure marked by impactful community projects and enhanced fellowship, earning Diamond Club President Award.',
    },
    {
      year: '2007',
      role: 'Induction into Lionism',
      description: 'Commenced his Lionistic journey by joining Lions Club of Bhubaneswar Youth, establishing nearly two decades of service.',
    },
  ],
  directoryPage: 'DISTRICT DIRECTORY - 2026-27 | 113-114',
  personalHighlights: [
    {
      title: 'Distinguished Engineering & Entrepreneurship',
      description: 'Mechanical Engineer by education and successful entrepreneur in the construction industry, building sustainable infrastructure and respected civic standing.',
    },
    {
      title: 'Global Traveler & Cricket Aficionado',
      description: 'Passionate world traveler who has visited all seven continents, and avid cricket enthusiast holding the distinction of attending five ICC Cricket World Cup finals.',
    },
    {
      title: 'Lion Leader Partner & Family Values',
      description: 'Wife Lion Minakhi Mishra is a qualified Cost Accountant and President of Lions Club of Bhubaneswar Youth. Their son Shreeman Arvind (NIT/IIM alumnus) and daughter-in-law Shree Mahapatro (IT Professional MNC) carry forward their values of service.',
    },
    {
      title: 'Leadership Development & Values-Based Approach',
      description: 'Renowned for organizing transformative GLT orientation workshops, inspiring future Lions with inclusivity, clarity, warmth, and profound dedication.',
    },
  ],
};
