export interface IPDGData {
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
  coupleImage: string;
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
  socialInitiatives: {
    title: string;
    description: string;
  }[];
}

export const IMMEDIATE_PAST_DISTRICT_GOVERNOR_2025_26: IPDGData = {
  id: 'hemant-kumar-khuntia',
  roleBadge: 'IMMEDIATE PAST DISTRICT GOVERNOR (2025-26)',
  roleTitle: 'Immediate Past District Governor (2025-26)',
  name: 'Lion Dr. Hemant Kumar Khuntia, MJF',
  partnerName: 'Lion Sarojini Sahoo',
  partnerRole: 'Educator & Active Lion Leader',
  location: 'Patrapada, Bhubaneswar, Odisha, India',
  club: 'Lions Club Bhubaneswar City',
  district: 'District 322C4',
  image: '/images/Immediate Past District Governor.png',
  coupleImage: 'images/leaders/khuntia_couple_enhanced.png',
  theme: 'EMBRACE THE SERVICE',
  themeSubtitle: 'Official Slogan & Theme for Lionistic Year 2025-26',
  quote: 'EMBRACE THE SERVICE',
  quoteAuthor: 'Lion Dr. Hemant Kumar Khuntia, MJF',
  quoteRole: 'Immediate Past District Governor (2025-26), District 322C4',
  bioP1:
    'Ln. Dr. Hemant Kumar Khuntia, MJF was born on 18th May 1961 in Village Patrapada, Bhubaneswar. Holding a Ph.D. degree in Molecular Biological study on Cholera in Odisha, he served over 33 years as an esteemed scientist in Regional Medical Research Center (ICMR), Bhubaneswar, publishing over 60 scientific research articles in reputable national and international peer-reviewed journals. He also contributed to WHO epidemiology programs and discovered a groundbreaking molecular diagnostic tool presented at the 99th Indian Science Congress.',
  bioP2:
    'Following retirement from RMRC, he joined as Associate Professor of Microbiology in the Institute of Veterinary Science and Animal Husbandry (IVSAH) under SOA Deemed University. Beginning his Lionism journey in 2006 with Lions Club Bhubaneswar City, he served with distinction as Club Secretary, President, Membership Chairperson, Leo Advisor, Treasurer, Zone Chairperson, Cabinet Treasurer, and District Governor (2025-26).',
  bioP3:
    'A passionate champion for animal healthcare and environmental restoration, Dr. Khuntia converted 30 acres of barren land into a lush green forest with over 3,000 plantations in Patrapada. Happily married to Lion Sarojini Sahoo, high school teacher and dedicated Lion, they are blessed with daughter Adyasha, pursuing her PhD in Neurobiology at Max Planck University in Munich, Germany.',
  fullBioParagraphs: [
    'Ln. Dr. Hemant Kumar Khuntia, MJF born on 18th May 1961 in a Village Patrapada that is very near to All India Institute of Medical Science (AIIMS) Bhubaneswar. Holding Ph.D. degree in Molecular Biological study on Cholera in Odisha, he served over 33 years in Regional Medical Research Center (ICMR), Bhubaneswar involving in various biomedical researches on different diseases in Odisha. During his tenure of research career he has published over 60 scientific research articles in various national and international peer reviewed journals bearing high repute. Ln Khuntia had participated in many seminars/ symposium and workshop including a program on Field Epidemiology of food borne disease at Bangkok in 2009 conducted by World Health Organization (WHO). He had presented a scientific article on development of molecular diagnostic tool in 99th Indian Science Congress in KIIT University, Bhubaneswar in 2012 which was his own discovery. After retirement from RMRC, Ln Khuntia joined as Associate Professor, Microbiology in Institute of Veterinary Science and Animal Husbandry (IVSAH) under SOA, Deemed to be University. In IVSAH he is playing a pioneering role in diagnosis of different pet animals for different diseases.',
    'Ln. Dr. Hemant Kumar Khuntia, MJF is an extraordinary lion leader and always harbors passion for Lionism. Keeping his vision constant, he proceeds very diligently to achieve the goals. Ln Dr H. K. Khuntia, MJF began his lionism carrier in 2006 being the member of Lions Club Bhubaneswar City. He has served as Club secretary in 2007-08 & 2008-09, Club President in 2011-12, Club Membership Chairperson from 2013-14, 2014-15 & 2016-17, Leo-Club advisor in 2015-16, Club Treasurer in 2016-17, Club Director 2020-21, Guiding Lion of Club Nayagarh in 2022-2024 and Club Membership Chairperson in 2022-23. He has acted as the Zone Chairperson in 2020-21 and Cabinet Treasurer in 2021-22.',
    'Service for animal health being one of the important activities in his club, Ln. Khuntia plays a key role in organizing the animal health camps for disease diagnosis and treatment. During his tenure of Presidentship, he has organized a state level Symposium on Vector and Vector borne diseases. Ln. Khuntia played pioneer role for the establishment of Lions Bhavan and its maintenance. Ln Khuntia has a great contribution for establishment of a Pathology laboratory named as Lions "Diagnostic Centre" in his club Lions club Bhubaneswar City.',
    'Apart from Lionism, Ln. Khuntia bears an aptitude for social service since his student career. He was two times president in a registered Club MCA in Patrapada, Bhubaneswar. During this tenure of president, due to his bold attempt and determination, 30 acre of bare land could be possible to convert to greenery jungle. About 3000 plantation was made around the beautiful play ground in MCA producing a balanced environment in that locality. The play ground is now used for morning walk, sports, animal health camp, marriage mandap, celebration of Raja festival and different cultural programs.',
    'Ln. Khuntia is a Life Member in National Vectors and Vector Borne Diseases and Odisha Lions Foundation Trust (OLFT), Member in Bharatiya Yoga Sansthan and acting as the Advisor in a mega club Maharaja Cricket Association, Patrapada, Bhubaneswar.',
    'His wife Lion Sarojini Sahoo is also an active member in Lions Club Bhubaneswar City. She is working as a teacher in Government High School in Bhubaneswar and they were blessed with only daughter Adyasha. Adyasha is continuing her PhD course on Neurobiology in Max Planck University, Munic, Germany. His family members are discipline worker of lions Club.',
    'Besides his involvement in several social works he is fond of animal health care. His dream is for Healthy Animal → Healthy food → Healthy India and Globe.',
  ],
  features: [
    {
      icon: 'heart',
      label: 'Slogan: Embrace the Service',
    },
    {
      icon: 'shield',
      label: 'Ph.D. Molecular Biology • 33+ Yrs ICMR Scientist',
    },
    {
      icon: 'globe',
      label: 'WHO Bangkok & Indian Science Congress Discovery',
    },
    {
      icon: 'users',
      label: 'Spouse: Lion Sarojini Sahoo (Educator & Active Lion)',
    },
  ],
  milestones: [
    {
      year: '2025 – 2026',
      role: 'District Governor (DG), District 322C4',
      description: 'Led District 322C4 with visionary dedication under the inspiring slogan "Embrace the Service".',
    },
    {
      year: '2022 – 2024',
      role: 'Guiding Lion of Lions Club Nayagarh',
      description: 'Mentored, nurtured, and guided Lions Club Nayagarh towards impactful community service.',
    },
    {
      year: '2021 – 2022',
      role: 'Cabinet Treasurer, District 322C4',
      description: 'Stewarded district financial governance, transparency, and strategic resource allocation.',
    },
    {
      year: '2020 – 2021',
      role: 'Zone Chairperson & Club Director',
      description: 'Coordinated clubs across the zone during challenging times with resilient service initiatives.',
    },
    {
      year: '2015 – 2017',
      role: 'Leo Advisor & Club Treasurer',
      description: 'Mentored the next generation of youth leaders in Leo clubs and ensured robust club financial stewardship.',
    },
    {
      year: '2011 – 2012',
      role: 'President, Lions Club Bhubaneswar City',
      description: 'Organized state-level Symposium on Vector-borne diseases, established Lions Diagnostic Centre & Lions Bhavan.',
    },
    {
      year: '2007 – 2009',
      role: 'Club Secretary (Two Consecutive Terms)',
      description: 'Streamlined club documentation, administration, and earned district-wide commendation for diligence.',
    },
    {
      year: '2006',
      role: 'Induction into Lionism',
      description: 'Joined Lions Club Bhubaneswar City, commencing two decades of steadfast humanitarian service.',
    },
  ],
  directoryPage: 'DISTRICT DIRECTORY - 2026-27 | 110-111',
  socialInitiatives: [
    {
      title: '30-Acre Afforestation & Greenery Jungle',
      description: 'As two-time president of MCA Patrapada, transformed 30 acres of barren land into a lush jungle with over 3,000 trees and a vibrant community playground.',
    },
    {
      title: 'Lions Diagnostic Centre & Lions Bhavan',
      description: 'Pioneered the establishment of a state-of-the-art pathology laboratory and Lions Bhavan for community healthcare and civic events.',
    },
    {
      title: 'Animal Health Care & Vector-Borne Diseases',
      description: 'Organized regular veterinary health and diagnosis camps across Odisha, championing the holistic vision of "Healthy Animal → Healthy Food → Healthy India & Globe".',
    },
    {
      title: 'Biomedical Innovation & Discovery',
      description: 'Published 60+ scientific articles and developed a novel molecular diagnostic tool presented at the 99th Indian Science Congress.',
    },
  ],
};
