export interface LeaderFeature {
  icon: 'globe' | 'handshake' | 'users' | 'shield' | 'star' | 'heart';
  label: string;
}

export interface GlobalLeader {
  id: string;
  number: string;
  roleShort: string;
  roleBadge: string;
  name: string;
  displayNameHeader?: string;
  country?: string;
  eyebrow?: string;
  subtitle?: string;
  contactDetails?: {
    address: string;
    phone: string;
    email: string;
  };
  location: string;
  image: string;
  bioP1: string;
  bioP2: string;
  bioP3?: string;
  fullBioParagraphs?: string[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  features: LeaderFeature[];
  themeTitle?: string;
  messageHeroTitle?: {
    prefix: string;
    highlight: string;
    subtitle: string;
  };
  fullMessage?: {
    greeting: string;
    paragraphs: string[];
    keyPriorities: string[];
    closing: string;
  };
}

export const GLOBAL_LEADERS: GlobalLeader[] = [
  {
    id: 'mark-s-lyon',
    number: '01',
    roleShort: 'INTERNATIONAL PRESIDENT',
    roleBadge: '2026 – 27 • INTERNATIONAL PRESIDENT',
    name: 'Mark S. Lyon',
    displayNameHeader: 'MARK S. LYON, (USA)',
    location: 'Brookfield, Connecticut, USA',
    image: 'images/leaders/mark-lyon.jpg',
    bioP1: "Mark S. Lyon, from Brookfield, Connecticut, USA, was elected to serve as the President of Lions International at the association's 108th International Convention held in Hong Kong, during 3-7 July 2026. President Lyon has worked in corporate legal administration and financial services for over 40 years. He is currently board administration manager with Synchrony Financial.",
    bioP2: "As a long-time resident of Brookfield and an active volunteer in his community, church and local government, his connection with Lions was already very well established before he became a member with the Brookfield Lions Club in 1996. He has served with distinction as International Director, Council Chairperson, and Multiple District Global Leadership Team Coordinator.",
    fullBioParagraphs: [
      "Mark S. Lyon, from Brookfield, Connecticut, USA, was elected to serve as the President of Lions International at the association's 108th International Convention held in Hong Kong, during 3-7 July 2026. President Lyon has worked in corporate legal administration and financial services for over 40 years. He is currently board administration manager with Synchrony Financial.",
      "As a long-time resident of Brookfield and an active volunteer in his community, church and local government, his connection with Lions was already very well established before he became a member with the Brookfield Lions Club in 1996..",
      "He was also appointed as a member of the LCI Forward project team, as a Global Action Team area leader, as a District Governor-Elect Seminar group leader, and as board liasion to the 2019 USA/Canada Lions Leadership Forum executive committee. President Lyon has also served as presenter, faculty and participant at countless training events and leadership forums throughout the years.",
      "In recognition for his service, he has received multiple International President's Awards and International President's Certificates of Appreciation as well as an International President's Leadership Award. President Lyon is also a recipient of the Ambassador of Good Will Award, the highest honor the association bestows upon its members. Additionally, he has been recognized as a Connecticut Knight of the Blind and a Connecticut Ambassador of Sight, and is the recipient of a number of project and service-related certificates.",
      "In addition to his Lions activities, President Lyon is active in numerous professional and community organizations. He has served on the board of directors for the Silver Lake Conference Center and Wide Horizons for Children. He is an associate member of the American Bar Association and a past member of the Association of Legal Administrators, the Society of Corporate Secretaries and Governance Professionals and the Shareholder Services Association. President Lyon is a Progressive Melvin Jones Fellow. His wife, Carolyn Faris Lyon, is also a long-time Lion and Progressive Melvin Jones Fellow. They are the proud parents of three incredible daughters."
    ],
    quote: "Together we serve, and together we make a greater impact.",
    quoteAuthor: "Mark S. Lyon",
    quoteRole: "International President 2026–27",
    features: [
      { icon: 'globe', label: 'Global Impact' },
      { icon: 'users', label: 'Community Development' }
    ],
    themeTitle: 'Rooted in Service',
    messageHeroTitle: {
      prefix: 'International President',
      highlight: 'Message',
      subtitle: 'Leadership, service and vision from Lions International.'
    },
    fullMessage: {
      greeting: "Dear Fellow Lions and Leos of District 322C4,",
      paragraphs: [
        "It is my profound honor to greet every devoted Lion, Leo, and volunteer in District 322C4. Our global family of 1.4 million members represents humanity at its absolute finest—stepping forward with compassion, dignity, and resolute action wherever help is needed.",
        "As we embark on this Lion year, our international theme, 'Rooted in Service,' calls us to look deeply at the communities we cherish. Every community project—whether restoring sight to an elder, feeding a hungry child, or mentoring a young Leo—is a vital branch stemming from our unwavering foundation of humanitarian service.",
        "District 322C4 has consistently demonstrated the true spirit of Lionism across Odisha. Your selfless dedication across rural outreach, eye care, youth empowerment, and emergency disaster relief embodies the heart of our mission. When we serve together with unified purpose, our collective impact knows no boundaries.",
        "Let us continue to ignite hope, cultivate friendship across borders, and demonstrate that where there is a need, there is always a Lion."
      ],
      keyPriorities: [
        "Expanding our global family through meaningful member engagement & Mission 1.5",
        "Deepening Lions Clubs International Foundation (LCIF) humanitarian grant impact",
        "Empowering youth and Leo clubs as the next generation of global service leaders",
        "Environmental stewardship, clean water access, and sustainable green initiatives"
      ],
      closing: "Yours in Humanitarian Service,\nMark S. Lyon\nInternational President, Lions Clubs International"
    }
  },
  {
    id: 'a-p-singh',
    number: '02',
    roleShort: 'IMM. PAST INTERNATIONAL PRESIDENT & LCIF CHAIRPERSON',
    roleBadge: '2025 – 26 • IMMEDIATE PAST INTERNATIONAL PRESIDENT & LCIF CHAIRPERSON',
    name: 'A. P. Singh',
    displayNameHeader: 'A. P. SINGH, (INDIA)',
    location: 'Kolkata, India',
    image: 'images/leaders/ap-singh.jpg',
    bioP1: "A. P. Singh, of Kolkata, India, was elected to serve as the President of Lions International at the association's 107th International Convention held at Orlando, Florida, USA during 13-17 July 2025.",
    bioP2: "Past President Singh is a practicing chartered accountant and has family business interests in automobile dealerships. A Lion since 1984 and a member of the Calcutta Vikas Lions Club, Past President Singh has held many positions within the association.",
    fullBioParagraphs: [
      "A. P. Singh, of Kolkata, India, was elected to serve as the President of Lions International at the association's 107th International Convention held at Orlando, Florida, USA during 13-17 July 2025.",
      "Past President Singh is a practicing chartered accountant and has family business interests in automobile dealerships.",
      "A Lion since 1984 and a member of the Calcutta Vikas Lions Club, Past President Singh has held many positions within the association, including district governor and council chairperson. He has served as GMT international coordinator for four years and as a member on a number of ad hoc board committees. He was chairperson for the 2017 DGE seminar in Chicago, USA, and has served as faculty at more than 50 ALLIS/RLLIS, RLLIS, FDIs and LCIP certification programs. He has also served as multi-national coordinator for Campaign SightFirst II, CA leader for Campaign 100, member of the LCIF Steering Committee and as chairperson of the National SightFirst Committee of India.",
      "Past President Singh has participated in and presented seminars at Area Forums in all constitutional areas. He was the co-chairperson of the Organizing Committee for the ISAAME Forum in Kolkata, India.",
      "In recognition of his service to the association, Past President Singh has received numerous awards, including multiple International President's Awards, as well as the Ambassador of Good Will Award, the highest honor the association grants its members. He is a major gift donor for Campaign SightFirst II and Campaign 100, and a progressive Melvin Jones Fellow.",
      "In addition to his Lions activities, Past President Singh is accredited with the initiation of various service programs in collaboration with other trusts, foundations and corporate houses. He has worked on establishing a web-based Lions leadership development platform, a micro-finance program, and has organized multiple large-scale online events to keep Lions engaged.",
      "Past President Singh has three children."
    ],
    quote: "Leadership is not a position, it is a responsibility to serve.",
    quoteAuthor: "A. P. Singh",
    quoteRole: "Immediate Past International President 2025–26",
    features: [
      { icon: 'handshake', label: 'Stronger Together' }
    ],
    themeTitle: 'Lead to Serve • Serve to Lead',
    messageHeroTitle: {
      prefix: 'Immediate Past International President',
      highlight: 'Message',
      subtitle: 'Leadership, service and vision from Lions International.'
    },
    fullMessage: {
      greeting: "Greetings to my fellow Lions of District 322C4 and ISAAME,",
      paragraphs: [
        "Service is the sacred thread that binds our global fellowship. Over four decades of my journey in Lionism, I have witnessed how a single act of kindness can transform an entire village, uplift a family in despair, and restore dignity to the vulnerable.",
        "Our calling is not determined by titles or accolades; it is defined by the lives we touch and the burdens we ease. In India and across Constitutional Area VI, we have shown the world that collective determination and grassroots service can overcome monumental challenges.",
        "Through the Lions Clubs International Foundation (LCIF), we stand beside every community facing crisis, blindness, hunger, childhood cancer, and natural calamities. The dedication of District 322C4 in Rayagada, Koraput, and surrounding regions shines as a beacon of genuine Lionism.",
        "Continue to lead with humility, serve with passion, and invite more compassionate souls into our ever-expanding family of service."
      ],
      keyPriorities: [
        "Mission 1.5: Accelerating membership growth to achieve 1.5 million Lions globally",
        "SightFirst & Comprehensive Vision Care across rural and underserved populations",
        "Rapid disaster response through LCIF Emergency and Community Recovery Grants",
        "Transparent governance, ethical leadership, and empowering community champions"
      ],
      closing: "With Warmest Lion Regards,\nA. P. Singh\nImmediate Past International President & LCIF Chairperson"
    }
  },
  {
    id: 'dr-manoj-shah',
    number: '03',
    roleShort: 'INTERNATIONAL FIRST VICE PRESIDENT',
    roleBadge: '2026 – 27 • INTERNATIONAL FIRST VICE PRESIDENT',
    name: 'Dr. Manoj Shah',
    displayNameHeader: 'DR. MANOJ SHAH',
    location: 'Nairobi, Kenya',
    image: 'images/leaders/manoj-shah-hq.jpg',
    bioP1: "Dr. Manoj Shah of Nairobi, Kenya was elected to serve as second vice president of Lions International at the association's 107th International Convention held in Orlando, Florida in July 2025 and currently serves as First Vice President. Vice President Shah is a successful businessman with interests in the automobile, property, hospitality and finance sectors.",
    bioP2: "A charter member of the Nairobi Greater Lions Club since 1988, Vice President Shah has held many offices within the association at club, district and international levels. He has served as a constitutional area leader of the Global Action Team – Africa and was chairman of the Africa Lions Steering Committee, which led to Africa being recognized as a separate constitutional area. He also served as a trustee of the Lions Clubs International Foundation and is a Campaign 100 Lead Gift Donor and LCIF Humanitarian Partner.",
    fullBioParagraphs: [
      "Dr. Manoj Shah of Nairobi, Kenya was elected to serve as second vice president of Lions International at the association's 107th International convention held in Orlando, Florida in July 2025. Vice President Shah is a successful businessman with interests in the automobile, property, hospitality and finance sectors.",
      "A charter member of the Nairobi Greater Lions Club since 1988, Vice President Shah has held many offices within the association at club, district and international levels. He has served as a constitutional area leader of the Global Action Team – Africa and was chairman of the Africa Lions Steering Committee, which led to Africa being recognized as a separate constitutional area. He also served as a trustee of the Lions Clubs International Foundation and is a Campaign 100 Lead Gift Donor and LCIF Humanitarian Partner.",
      "A passionate advocate for leadership development, Vice President Shah has served as faculty at several International Lions Leadership Institutes and facilitated leadership workshops across Africa and Asia. He is a certified LCIP trainer for Lions International and has led the District Governors-Elect Seminar as a group leader multiple times.",
      "Vice President Shah's philanthropic endeavors have left an indelible mark on the community. He played a pivotal role in establishing Lions Service Centers in Kenya, including the Lions Renal Unit, Lions Dental Center and Lions Hearing Center. Notably, he spearheaded the establishment of the first Lions Eye Bank in Kenya and serves as vice chairman of the Board of Management of the Lions SightFirst Eye Hospital in Nairobi. Additionally, he has been instrumental in establishing the first two Lions Comprehensive Diabetic Care Centers in Kenya.",
      "Vice President Shah has received numerous accolades, including the Elder of the Burning Spear (EBS) Award by the president of the Republic of Kenya for his role in Nation Building, Ambassador of Good Will Award by Lions International and the prestigious Commander to the Venerable of St. John Medal (CStJ) from Her Majesty Queen Elizabeth II for Community Engagement and conferred with an Honorary Doctorate in Humanity. His achievements have been highlighted in his published biography titled One in A Million.",
      "In addition to his Lions activities, Vice President Shah is active in numerous professional and community organizations. He is currently the chairman of the M.P. Shah Hospital, chairman of the Automobile Association of Kenya Road Safety Council, member of the Priory Council of St. John, trustee of the Kilimanjaro Blind Trust, board member of Special Olympics Kenya and an active member of the Visa Oshwal Community. At the national level, he has also served as the chairperson of The National Transport and Road Safety Authority of Kenya (NTSA).",
      "Vice President Shah is married to Jayna, an equally dedicated member of Lions Club Nairobi Greater and are both Progressive Melvin Jones Fellows. They are proud parents to two daughters — Dr. Priyum and Lion Dr. Soyum, a resolute leader and Progressive 7 Diamond Melvin Jones Fellow — and proud grandparents to two granddaughters."
    ],
    quote: "Together we serve, and together we make a greater impact.",
    quoteAuthor: "Dr. Manoj Shah",
    quoteRole: "International First Vice President 2026–27",
    features: [
      { icon: 'globe', label: 'Global Impact' },
      { icon: 'users', label: 'Community Development' }
    ],
    themeTitle: 'Unified Purpose Across Continents',
    fullMessage: {
      greeting: "Warm Greetings to District 322C4 Lions & Friends,",
      paragraphs: [
        "True strength lies in our unity of action across borders and continents. When Africa was recognized as a distinct constitutional area, it was a testament to the fact that every corner of our globe has unique power to heal and inspire.",
        "From Nairobi to Odisha, the challenges of poverty, access to healthcare, and community resilience require us to build sustainable bridges of collaboration. Our clubs are the heartbeat of our organization—delivering tangible impact right where people live.",
        "I commend District 322C4 for its steadfast commitment to maternal and child healthcare, educational scholarships, and proactive community service. Let us keep our sights high and our hearts open as we elevate Lionism to greater heights."
      ],
      keyPriorities: [
        "Cross-continental humanitarian partnerships and healthcare initiatives",
        "Capacity building for club officers and regional leadership institutes",
        "Sustainable water, sanitation, and hygiene (WASH) infrastructure",
        "Empowering women and youth as leaders in global service"
      ],
      closing: "In Fellowship and Service,\nDr. Manoj Shah\nInternational First Vice President"
    }
  },
  {
    id: 'tony-benbow',
    number: '04',
    roleShort: 'INTERNATIONAL SECOND VICE PRESIDENT',
    roleBadge: '2026 – 27 • INTERNATIONAL SECOND VICE PRESIDENT',
    name: 'Tony Benbow',
    displayNameHeader: 'TONY BENBOW, (Australia)',
    location: 'Melbourne, Australia',
    image: 'images/leaders/tony-benbow.jpg',
    bioP1: "Tony Benbow was elected to serve as the Second Vice President of Lions International at the association's 108th International Convention held at Hongkong during 3-7 July 2026. Vice President Tony joined the Lions Club of South Vermont as a Charter Member after commencing his community service in the Rotaract Club of Nunawading where he was a member for 10 years.",
    bioP2: "At District level, Vice President Tony held many roles on Cabinet including Zone Chairman, Promotions Chairman and Cabinet Treasurer for 7 years, to Vice District Governor and District Governor. Following his year as District Governor, Tony was elected Council Chairman of Lions Australia in 2007/8.",
    fullBioParagraphs: [
      "Tony Benbow was elected to serve as the Second Vice President of Lions International at the association's 108th International Convention held at Hongkong during 3-7 July 2026.",
      "Vice President Tony joined the Lions Club of South Vermont as a Charter Member after commencing his community service in the Rotaract Club of Nunawading where he was a member for 10 years.",
      "At District level, Vice President Tony held many roles on Cabinet including Zone Chairman, Promotions Chairman and Cabinet Treasurer for 7 years, to Vice District Governor and District Governor. Following his year as District Governor, Tony was elected Council Chairman of Lions Australia in 2007/8.",
      "On completion of his term as Council Chairman, Vice President Tony was appointed to the International role of Area Leader Global Membership Team for Australia, a new role created by the International Board to support our Membership program. He was then appointed into a similar role for Leadership for Australia before taking on the role of Constitutional Area 7 Leader role for Membership and Leadership.",
      "Vice President Tony was elected to the International Board of Directors in 2016 where he served a two year term. During his first year he was a member of the Leadership Committee and Vice Chair of the Audit Committee. The following year was appointed Chairperson of the Finance and Headquarters Committee. He has also held other roles in Lions, both at the local and International level. He was Deputy Chairman of the 2010 International Convention Host Committee, Constitutional Area Leader for CA7 for the Global Action Team and was the Host Committee Chairperson for the recent International Convention held in Melbourne in June 2024.",
      "As a Lions Certified Instructor, Vice President Tony has also been invited to serve as a Group Leader on the District Governor's Elect Seminar in Hamburg, Toronto and Honolulu and service as a Group Leader during COVID in a virtual Leader capacity.",
      "Vice President Tony has a passion to serve and holds a number of positions in other organisations. He is the Chairman of the Lions House Foundation Inc. which he has held for a number of years and the Victorian State Director and Chairman of the Australian Lions Foundation. He is also a member of the Institute of Community Directors Australia.",
      "Throughout his Lions and business career, family has always been important to Tony. Vice President Tony's wife-Sue is also a Lion and an active member of the Lions Club of South Vermont. She is also a Melvin Jones Fellow. Together with Nicole and Michael, they have always fully supported Tony."
    ],
    quote: "Service is the rent we pay for the space we occupy on earth.",
    quoteAuthor: "Tony Benbow",
    quoteRole: "International Second Vice President 2026–27",
    features: [
      { icon: 'shield', label: 'Stronger Communities' },
      { icon: 'star', label: 'Youth & Education' }
    ],
    themeTitle: 'Grassroots Service & Tomorrow’s Leaders',
    fullMessage: {
      greeting: "Greetings to the Dedicated Lions of District 322C4,",
      paragraphs: [
        "My journey in service began in youth community engagement, and that foundation taught me a lasting truth: when you empower young people with the opportunity to serve, you plant the seeds of an enduring and compassionate society.",
        "Throughout my years across Australia and internationally, I have seen that no project is too small to change a life. Whether it is mentoring students, equipping vocational training workshops, or responding to regional crises, Lions make an indelible difference.",
        "I applaud District 322C4 for your vibrant youth clubs, humanitarian work, and community fellowship. Let us continue to serve with joy, enthusiasm, and boundless generosity."
      ],
      keyPriorities: [
        "Youth empowerment and Leo-to-Lion transition mentoring",
        "Grassroots community safety and emergency preparedness",
        "Strengthening club fellowship, retention, and member recognition",
        "Active involvement in childhood cancer support and research funding"
      ],
      closing: "Warm Australian Regards,\nTony Benbow\nInternational Second Vice President"
    }
  },
  {
    id: 'c-robert-rettby',
    number: '05',
    roleShort: 'INTERNATIONAL THIRD VICE PRESIDENT',
    roleBadge: '2026 – 27 • INTERNATIONAL THIRD VICE PRESIDENT',
    name: 'Robert Rettby',
    displayNameHeader: 'ROBERT RETTBY',
    country: '(Switzerland)',
    location: 'Zurich, Switzerland',
    image: 'images/leaders/robert-rettby.jpg',
    bioP1: "Robert Rettby from MD 102 (Switzerland) was elected to serve as the Third Vice President of Lions International at the association's 108th International Convention held at Hongkong during 3-7 July 2026.",
    bioP2: "In addition to his recent roles as the LCIF Constitutional Area (CA) IV leader and coordinating Lion for Provisional District 135, Vice President Rettby served as chairperson of the Membership Development Committee, GAT CA IV leader, Campaign 100 International Committee co-VP CA IV, Centennial Action Committee chairperson CAIV, District Governor-Elect Seminar group leader, and served on a number of local and international committees, all advancing the association's mission and goals over his nearly 33 years as a Lion.",
    bioP3: "Vice President Rettby is a civil engineer and spent his professional career as a senior executive in the construction industry. As an active member of his community, he has a long-standing history of service to our association and foundation, along with representing multiple trade associations and sports organizations.",
    fullBioParagraphs: [
      "Robert Rettby from MD 102 (Switzerland) was elected to serve as the Third Vice President of Lions International at the association's 108th International Convention held at Hongkong during 3-7 July 2026.",
      "In addition to his recent roles as the LCIF Constitutional Area (CA) IV leader and coordinating Lion for Provisional District 135, Vice President Rettby served as chairperson of the Membership Development Committee, GAT CA IV leader, Campaign 100 International Committee co-VP CA IV, Centennial Action Committee chairperson CAIV, District Governor-Elect Seminar group leader, and served on a number of local and international committees, all advancing the association's mission and goals over his nearly 33 years as a Lion.",
      "Vice President Rettby is a civil engineer and spent his professional career as a senior executive in the construction industry. As an active member of his community, he has a long-standing history of service to our association and foundation, along with representing multiple trade associations and sports organizations."
    ],
    quote: "Together we serve, and together we make a greater impact.",
    quoteAuthor: "Robert Rettby",
    quoteRole: "International Third Vice President 2026–27",
    features: [
      { icon: 'globe', label: 'Global Impact' },
      { icon: 'users', label: 'Community Development' }
    ],
    themeTitle: 'Innovation and Global Fellowship',
    fullMessage: {
      greeting: "Dear Lions and Friends across District 322C4,",
      paragraphs: [
        "Modern humanitarian service requires both compassionate hearts and innovative thinking. In our rapidly evolving world, Lions International stands as a timeless beacon of solidarity and practical action.",
        "From digital service tracking to eco-friendly community renewal, our shared commitment allows us to respond swiftly and effectively to environmental and humanitarian needs wherever they arise.",
        "Your tireless efforts in District 322C4 inspire the international board. Together, we will continue to build resilient communities and leave an enduring legacy of service for generations to come."
      ],
      keyPriorities: [
        "Environmental preservation and clean energy community initiatives",
        "Harnessing digital tools for efficient disaster relief deployment",
        "Expanding Lions Clubs International Foundation (LCIF) global partnerships",
        "Nurturing international cultural understanding and fellowship"
      ],
      closing: "In Friendship and Service,\nC. Robert Rettby\nInternational Third Vice President"
    }
  },
  {
    id: 'subhash-babu',
    number: '06',
    roleShort: 'INTERNATIONAL DIRECTOR',
    roleBadge: '2026 – 28 • INTERNATIONAL DIRECTOR',
    name: 'Suraj Kumar Bagla',
    displayNameHeader: 'SURAJ KUMAR BAGLA',
    eyebrow: 'INTERNATIONAL DIRECTORS FROM INDIA',
    subtitle: 'International Director 2026-28',
    location: 'Kolkata, India',
    image: 'images/SURAJ KUMAR BAGLA.png',
    bioP1: "Suraj Bagla, from Kolkata, India, was elected to serve as a two-year term as an international director of Lions Clubs International at the association's 108th international convention in Hong Kong, China that was held July 2, 2026, through July 7, 2026. Director Suraj joined the organization as a Leo in 1984 and became a charter member of Calcutta Park Avenue Lions Club in 1994. He has held a number of offices in the association including International Board of Directors Appointee, cabinet secretary, cabinet treasurer, district governor, council secretary, GLT MD coordinator, GMTMD coordinator and GAT area leader.",
    bioP2: "In recognition of his service to the association, he has received numerous awards including Lion of the Year three times in his district. He was also awarded the Top 5 District Governor Award in 2008-09.",
    bioP3: "Director Suraj is the recipient of 11 International President's Awards, four International President's Leadership Awards and numerous International President's Certificates of Appreciation. He is also a Progressive Melvin Jones Fellow.",
    fullBioParagraphs: [
      "Suraj Bagla, from Kolkata, India, was elected to serve as a two-year term as an international director of Lions Clubs International at the association's 108th international convention in Hong Kong, China that was held July 2, 2026, through July 7, 2026. Director Suraj joined the organization as a Leo in 1984 and became a charter member of Calcutta Park Avenue Lions Club in 1994. He has held a number of offices in the association including International Board of Directors Appointee, cabinet secretary, cabinet treasurer, district governor, council secretary, GLT MD coordinator, GMTMD coordinator and GAT area leader.",
      "In recognition of his service to the association, he has received numerous awards including Lion of the Year three times in his district. He was also awarded the Top 5 District Governor Award in 2008-09.",
      "Director Suraj is the recipient of 11 International President's Awards, four International President's Leadership Awards and numerous International President's Certificates of Appreciation. He is also a Progressive Melvin Jones Fellow.",
      "FDI and LCIP graduate Suraj has been a faculty member at ELLI, ALLI, FDI and LCIP. He has also served as the group leader for the DGE Seminar and has attended over 20 international conventions to date. In addition, he has sponsored more than 300 new members and helped charter 41 new Lions clubs. Director Suraj is the managing director of Kaybee International, an official licensee of Lions Clubs International.",
      "Director Suraj receives immense support from his wife, Rashmi, who is allso a past council chairperson and a Progressive Melvin Jones Fellow. They are followed in their Lion legacy by their two sons, Aayush and Akshit, both past Leo-Lion Board Liaisons and Progressive Melvin Jones Fellows, as well as their daughter-in-law, Dhvani, past Leo district president as well as a Melvin Jones Fellow. They have one granddaughter who is also a Melvin Jones Fellow."
    ],
    contactDetails: {
      address: "Kaybee International, Siddha Weston,\n9, Weston Street, Suite No. 209,\nKolkata 700 013",
      phone: "(O) 4063 3009 (M) 98300 32704",
      email: "suraj_bagla@rediffmail.com"
    },
    quote: "Together we serve, and together we make a greater impact.",
    quoteAuthor: "Suraj Kumar Bagla",
    quoteRole: "International Director 2026–28",
    features: [
      { icon: 'shield', label: 'Global Leadership' },
      { icon: 'heart', label: 'Dedicated Service' }
    ],
    themeTitle: 'Grassroots Service for Every Community',
    fullMessage: {
      greeting: "Namaste and Warm Greetings to the Stalwarts of District 322C4,",
      paragraphs: [
        "As an International Director representing our proud nation and ISAAME on the International Board, it fills my heart with immense pride to see the sterling work carried out by the Lions of District 322C4.",
        "Having served in Lionism since 1984 starting as a Leo, I have seen first-hand that sustainable change happens when dedicated individuals roll up their sleeves and work directly with the grassroots.",
        "From health and hunger alleviation to education and community development, your dedication reflects the gold standard of Lionism. Let us stand united, support LCIF generously, and reach every underserved soul in need of our compassion."
      ],
      keyPriorities: [
        "Strengthening club chartering, youth Leo programs, and membership growth",
        "Supporting Global Action Team (GAT) outreach and leadership development",
        "Expanding Melvin Jones Fellowships and generous LCIF contributions",
        "Fostering grassroots community empowerment across all zones"
      ],
      closing: "Yours in Lionism & Service,\nSuraj Kumar Bagla\nInternational Director 2026-28, Lions Clubs International"
    }
  }
];
