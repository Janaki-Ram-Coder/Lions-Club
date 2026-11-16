export interface DistrictGovernorData {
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
  milestones: {
    year: string;
    role: string;
    description: string;
  }[];
  directoryPage: string;
}

export const DISTRICT_GOVERNOR_2026_27: DistrictGovernorData = {
  id: 'aswini-kumar-dash',
  roleBadge: 'DISTRICT GOVERNOR (2026-27)',
  roleTitle: 'District Governor 2026-27',
  name: 'Lion Er. Aswini Kumar Dash',
  partnerName: 'Lion Sushreeta Dash',
  partnerRole: 'First Lady & District GLT Coordinator',
  location: 'Rayagada, Odisha, India',
  club: 'Lions Club of Rayagada',
  district: 'District 322C4',
  image: '/images/District Governor.png',
  theme: 'JOIN HANDS, SERVE HEARTS',
  themeSubtitle: 'Theme for the Lionistic Year 2026-27',
  quote: 'JOIN HANDS, SERVE HEARTS',
  quoteAuthor: 'Lion Er. Aswini Kumar Dash',
  quoteRole: 'District Governor (2026-27), District 322C4',
  bioP1:
    'Ln Er. Aswini Kumar Dash was born on 25th August 1970, the eldest son of Ln. Dr. Dukhishyam Dash and Ln. Alaka Dash. He completed his B. Tech (Electronics) and M.Tech (IM). After completion of his Engineering he worked in Birla Tyres as an engineer and later joined as lecturer in Govt. Polytechnic Rayagada. His passion towards education motivated him to become an Edupreneur. After serving nearly 10 years in Govt. Polytechnic he founded Academic Heights Public School (CBSE) at Rayagada and also runs a dedicated skill development center.',
  bioP2:
    'Attracted towards Lionism at a very young age by his parents, who are both senior Lions of our district, he joined Lions Club Rayagada and served in numerous leadership positions. As Club President, he expanded membership strength to nearly 100. At the district level, he served as ZC, RC, Quest Chairperson, District GAT Member for 3 years, GMT Coordinator (2020-22), GLT Coordinator (2022-23), and Cabinet Secretary (2023-24). Recipient of Best Zone Chairperson, Best RC, and Multiple 322 Best Leadership Awards.',
  bioP3:
    'Elected as VDG2 (2024-25), VDG1 (2025-26), and District Governor for 2026-27, installed at the 108th Lions International Convention in Hong Kong. Happily married to Ln. Sushreeta, active Lion and currently GLT Coordinator of District 322C4, and blessed with twin daughters Shrestha (pursuing MBBS at Pondicherry) and Sarvestha (working at Chennai).',
  fullBioParagraphs: [
    'Ln Er. Aswini Kumar Dash born on 25th August 1970. He is the eldest son of Ln. Dr. Dukhishyam Dash and Ln. Alaka Dash.',
    'He completed his B. Tech (Electronics) and M.Tech (IM). After completion of his Engineering he worked in Birla tyres as an engineer and later on joined as lecturer in Govt. Polytechnic Rayagada. His passions towards education motivate him to be an Edupreneur. After serving nearly 10 years in Govt Polytechnic he left the job and started a CBSE school in the name Academic heights public school at Rayagada. He is also running a skill development center.',
    'He was attracted towards Lionism at a very young age as his father and mother both are very senior lions of our district. He joined Lions Club Rayagada and occupied various post in the club level. When he was president of the club he focused different activities of the club and added many new members and took the membership strength to nearly 100.',
    'In the district level, he was ZC, RC, Quest chairperson. He was also member of District GAT Team for 3 years. He was GMT coordinator in 2020-21 and 2021-22. He was GLT coordinator in 2022-23. He was cabinet secretary in the year 2023-24. He is recipient of best zone chairperson, best RC. He has also received best Leadership Award from our multiple in 2019-20 and 2020-21.',
    'He was elected as VDG2 in the year 2024-25 and VDG1 in 25-26. He was elected as DG in the year 26-27 and installed in the 108th Lions international convention in Hongkong.',
    'His theme for the lionstic year 2026-27 is JOIN HANDS, SERVE HEARTS. Apart from Lionism Ln Aswini Kumar Dash has extended his support for many other Organizations like Walkers club, Engineer forum, Indian society for technical education.',
    'He is happily married to Ln. Sushreeta who is also very active Lion Member in our district. At present she is GLT coordinator of our district. He is blessed with twin daughters Shrestha who is Pursuing MBBS at Pondicherry and Sarvestha who is working at Chennai.',
  ],
  features: [
    {
      icon: 'heart',
      label: 'Theme: Join Hands, Serve Hearts',
    },
    {
      icon: 'shield',
      label: 'Edupreneur & M.Tech Electronics Engineer',
    },
    {
      icon: 'globe',
      label: 'Installed at 108th Convention, Hong Kong',
    },
    {
      icon: 'users',
      label: 'First Lady: Ln. Sushreeta Dash (GLT Coordinator)',
    },
  ],
  milestones: [
    {
      year: '2026 – 2027',
      role: 'District Governor (DG), District 322C4',
      description: 'Elected as District Governor and installed at the 108th Lions International Convention in Hong Kong.',
    },
    {
      year: '2025 – 2026',
      role: 'First Vice District Governor (VDG1)',
      description: 'Spearheaded district-wide growth, club strengthening, and service initiatives.',
    },
    {
      year: '2024 – 2025',
      role: 'Second Vice District Governor (VDG2)',
      description: 'Coordinated district leadership development and community outreach across 322C4.',
    },
    {
      year: '2023 – 2024',
      role: 'Cabinet Secretary, District 322C4',
      description: 'Managed district administration, documentation, and coordination across all zones and regions.',
    },
    {
      year: '2022 – 2023',
      role: 'Global Leadership Team (GLT) Coordinator',
      description: 'Led leadership development, officer institutes, and skill enhancement programs.',
    },
    {
      year: '2020 – 2022',
      role: 'Global Membership Team (GMT) Coordinator (2 Terms)',
      description: 'Drove new member induction and club expansion; honored with Multiple 322 Best Leadership Award.',
    },
    {
      year: 'Club President',
      role: 'President, Lions Club of Rayagada',
      description: 'Invigorated club service activities and elevated membership strength to nearly 100 dedicated Lions.',
    },
  ],
  directoryPage: 'DISTRICT DIRECTORY - 2026-27 | 112',
};
