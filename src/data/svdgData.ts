export interface SVDGData {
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
    icon: 'heart' | 'star' | 'globe' | 'shield' | 'users' | 'graduation';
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

export const SECOND_VICE_DISTRICT_GOVERNOR_2025_26: SVDGData = {
  id: 'sangita-babu',
  roleBadge: 'SECOND VICE DISTRICT GOVERNOR (2025-26)',
  roleTitle: 'Second Vice District Governor 2025-26',
  name: 'Lion Dr. Sangita Babu, MJF',
  partnerName: 'Lion Dr. Trinath Mishra',
  partnerRole: 'Professor of Cardiology, M.K.C.G. Medical College, Berhampur',
  location: 'Berhampur, Odisha, India',
  club: 'Lions Club of Brahmapur Diamond',
  district: 'District 322C4',
  image: '/images/Second Vice District Governor.png',
  theme: 'Empowerment Through Education, Compassionate Service & Leadership',
  themeSubtitle: 'Vision for Lionistic Year 2025-26',
  quote: 'Every child deserves the opportunity to learn, grow and dream.',
  quoteAuthor: 'Lion Dr. Sangita Babu, MJF',
  quoteRole: 'Second Vice District Governor (2025-26), District 322C4',
  bioP1:
    'Born on 3rd March, 1960 to Sri Jayanarayan Babu and Smt. Rukmini Babu, Ln. Sangita Babu has built a life grounded in education, discipline and service. Holding a Ph.D. in American Literature from Berhampur University, she served in various Government Colleges of Odisha from 1983 to 2020 and retired as Principal from Sashi Bhusan Rath Govt. Women\'s Autonomous College, Berhampur (2014-2020).',
  bioP2:
    'Her passion for social service is exemplified by her leadership as President of Nabajeevan Seva Ashram, Madanmohanpur, an orphanage and old-age home sheltering 108 children and elderly inmates. In Lionism, she rose rapidly through Lions Club of Brahmapur Gold and Brahmapur Diamond, serving as Club Secretary, Club President, and District GST Coordinator with dedication, transparency and teamwork.',
  bioP3:
    'She is married to Dr. Trinath Kumar Mishra, Professor of Cardiology at M.K.C.G. Medical College, Berhampur, and blessed with a daughter Shivani, Director at Novo Nordisk in Singapore. Her family is seamlessly rooted in education, healthcare, global leadership, and compassionate care for stray animals.',
  fullBioParagraphs: [
    'Born on 3\'d March, 1960 to Sri Jayanarayan Babu and Smt. Rukmini Babu, Ln. Sangita Babu has built a life grounded in education, discipline and service. She completed her 10th and +2 education from Durgapur and subsequently did her graduation with English Hons. Her passion for English Literature made her complete her post-graduation in English from Sambalpur University. She completed her Ph.D. in American Literature from Berhampur University.',
    'Ln. Dr. Sangita Babu served in various Government Colleges of Odisha from 1983 to 2020 and retired as Principal from Sashi Bhusan Rath Govt. Women\'s Autonomous College, Berhampur (2014-2020). Her professional career reflects administrative excellence, academic integrity and empowerment. During her tenure as Principal, Shashi Bhusan Rath Women\'s College, saw a significant change. She kept no stone unturned to transform the dilapidated college building into a massive multistoried iconic structure. She is married to Dr. Trinath Kumar Mishra, Professor of Cardiology, M.K.C.G. Medical College, Berhampur and blessed with a daughter Shivani who is posted as Director, Nov Nordisk in Singapore. Her family is seamlessly rooted in education, healthcare and global leadership. Both her daughter and husband are ardent lovers of stray animals and work for their safety.',
    'Her work proves her passion for social service. Most recognizable amongst them is her service to the orphans of Navajeevan Seva ashram. She is deeply involved with Nabajeevan Seva Ashram, Madanmohanpur as the President. Nabajeevan Seva ashram is an orphanage and old-age home that shelters around 108 children and elderly inmates. Her contributions include funding school fees, tuition, books and uniforms to the children. Moreover, she provides them with computers and sewing machines for skill development, supports vocational empowerment, arranges wrestling and dance training for girls ensuring a holistic growth to break the cycle of poverty. She also spares her quality time with the students by supporting them with academic classes to enhance their career. She firmly believes: "Every child deserves the opportunity to learn, grow and dream".',
    'She joined lions club of Brahmapur Gold and then shifted to Lions club of Brahmapur Diamond. As Secretary and President of her home club, she has received many accolades. She served as Member, Board of Directors, as Club Secretary, Club President and District GST Coordinator. Her tenure in each role has been marked by dedication, transparency and teamwork, because of her vision, her leadership, zeal to serve, her favor for social work she has a meteoric rise in Lionism.',
  ],
  features: [
    {
      icon: 'graduation',
      label: 'Ph.D. in American Literature & Retd. Principal',
    },
    {
      icon: 'shield',
      label: 'Melvin Jones Fellow (MJF) & District GST Coordinator',
    },
    {
      icon: 'heart',
      label: 'President, Nabajeevan Seva Ashram (108 Inmates)',
    },
    {
      icon: 'users',
      label: 'Spouse: Dr. Trinath Kumar Mishra (Prof. of Cardiology)',
    },
  ],
  cabinetRoles: [
    'Second Vice District Governor (2025-26)',
    'District GST Coordinator',
    'Club President, Lions Club of Brahmapur Diamond',
    'Club Secretary, Lions Club of Brahmapur Diamond',
    'Member, Board of Directors',
    'Member, Lions Club of Brahmapur Gold',
  ],
  awards: [
    'Melvin Jones Fellow (MJF)',
    'Administrative Excellence as Principal (2014-2020)',
    'Exemplary Leadership in Women Empowerment',
    'Outstanding Service - Nabajeevan Seva Ashram',
    'Distinguished Club President Accolades',
    'District GST Coordinator Recognition',
  ],
  milestones: [
    {
      year: '2025 – 2026',
      role: 'Second Vice District Governor (SVDG)',
      description: 'Elected to district executive leadership, spearheading service, transparency, teamwork, and empowerment.',
    },
    {
      year: 'District Role',
      role: 'District GST Coordinator',
      description: 'Coordinated global service initiatives across District 322C4 with visionary dedication and social impact.',
    },
    {
      year: 'Club Leadership',
      role: 'President & Secretary, LC Brahmapur Diamond',
      description: 'Steered home club with distinction, receiving numerous accolades for dedication, teamwork, and service.',
    },
    {
      year: '2014 – 2020',
      role: 'Principal, Sashi Bhusan Rath Govt. Women\'s Autonomous College',
      description: 'Transformed the dilapidated college infrastructure into an iconic multistoried institution with academic integrity.',
    },
    {
      year: 'Social Mission',
      role: 'President, Nabajeevan Seva Ashram, Madanmohanpur',
      description: 'Leading shelter for 108 orphans and elderly inmates; providing schooling, computers, sewing machines, wrestling, and dance training.',
    },
    {
      year: 'Academic Career',
      role: '1983 – 2020 Government College Faculty',
      description: 'Over 37 years of distinguished teaching across Government Colleges of Odisha following Ph.D. in American Literature.',
    },
  ],
  directoryPage: 'DISTRICT DIRECTORY - 2026-27 | 115-116',
  personalHighlights: [
    {
      title: 'Academic Distinction & Institutional Transformation',
      description: 'Holder of a Ph.D. in American Literature from Berhampur University, she retired as Principal of Sashi Bhusan Rath Govt. Women\'s Autonomous College, Berhampur (2014-2020) after transforming its dilapidated structure into an iconic multistoried center of learning.',
    },
    {
      title: 'Nabajeevan Seva Ashram Presidency',
      description: 'President of Nabajeevan Seva Ashram, Madanmohanpur, home to 108 orphans and elderly persons. Personally funds education, uniforms, books, computers, sewing machines, and vocational wrestling/dance training for girls.',
    },
    {
      title: 'Medical & Healthcare Family Leadership',
      description: 'Married to Dr. Trinath Kumar Mishra, Professor of Cardiology at M.K.C.G. Medical College, Berhampur. Daughter Shivani serves as Director at Novo Nordisk in Singapore. The entire family actively champions the protection and safety of stray animals.',
    },
    {
      title: 'Meteoric Rise in Lionism',
      description: 'Progressed from Lions Club of Brahmapur Gold to Brahmapur Diamond, serving on the Board of Directors, as Club Secretary, Club President, and District GST Coordinator, praised for her transparency and zeal.',
    },
  ],
};
