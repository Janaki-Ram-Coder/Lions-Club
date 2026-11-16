export interface CouncilOfficer {
  id: string;
  role: string;
  roleType: 'chairperson' | 'past-chairperson' | 'vice-chairperson' | 'secretary' | 'deputy-secretary' | 'treasurer' | 'deputy-treasurer';
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  iconName: 'user' | 'history' | 'users' | 'file-text' | 'coins' | 'shield';
  name: string;
  image: string;
  fallbackImage: string;
  address: string;
  phones: string[];
  email?: string;
  state: string;
}

export const COUNCIL_OFFICERS: CouncilOfficer[] = [
  {
    id: 'lion-saloni-salvi',
    role: 'COUNCIL CHAIRPERSON',
    roleType: 'chairperson',
    badgeBg: 'bg-[#1e3a8a]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#1e3a8a]',
    iconName: 'user',
    name: 'Lion Saloni Salvi',
    image: '/images/leaders/saloni-salvi.jpg',
    fallbackImage: '/images/leaders/officer_0.jpg',
    address: '45, Ballygunge Terrace, Golpark, Kolkata-700029',
    phones: ['9830113101'],
    email: 'salonisalvi73@gmail.com',
    state: 'West Bengal',
  },
  {
    id: 'lion-nirmal-kumar-bhura',
    role: 'IMMEDIATE PAST COUNCIL CHAIRPERSON',
    roleType: 'past-chairperson',
    badgeBg: 'bg-[#581c87]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#581c87]',
    iconName: 'history',
    name: 'Lion Nirmal Kumar Bhura',
    image: '/images/leaders/nirmal-kumar-bhura.jpg',
    fallbackImage: '/images/leaders/officer_3.jpg',
    address: 'Ajay Traders, Silchar Road, Karimganj, Assam-788710',
    phones: ['9435075200'],
    email: 'bhuranirmal55@yahoo.com',
    state: 'Assam',
  },
  {
    id: 'lion-pralubdha-jena',
    role: 'VICE COUNCIL CHAIRPERSON',
    roleType: 'vice-chairperson',
    badgeBg: 'bg-[#831843]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#831843]',
    iconName: 'users',
    name: 'Lion Pralubdha Jena',
    image: '/images/leaders/pralubdha-jena.jpg',
    fallbackImage: '/images/leaders/officer_5.jpg',
    address: 'Bus Stand By Pass Road, Jajpur Road, Jajpur, Odisha-755019',
    phones: ['9861248200'],
    email: 'jenapk@rediffmail.com',
    state: 'Odisha',
  },
  {
    id: 'lion-th-kesho-singh',
    role: 'COUNCIL SECRETARY',
    roleType: 'secretary',
    badgeBg: 'bg-[#065f46]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#065f46]',
    iconName: 'file-text',
    name: 'Lion TH Kesho Singh',
    image: '/images/leaders/th-kesho-singh.jpg',
    fallbackImage: '/images/leaders/officer_6.jpg',
    address: 'Kwakeithel, Heinoukhongnembi, Thokchom Leikai, Imphal-795001',
    phones: ['98622 55763', '87873 50683'],
    email: undefined,
    state: 'Manipur',
  },
  {
    id: 'lion-dipak-agarwal',
    role: 'COUNCIL TREASURER',
    roleType: 'treasurer',
    badgeBg: 'bg-[#1e40af]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#1e40af]',
    iconName: 'coins',
    name: 'Lion Dipak Agarwal',
    image: '/images/leaders/dipak-agarwal.jpg',
    fallbackImage: '/images/leaders/officer_4.jpg',
    address: 'Vill. Maynamapara, Po & Ps. Maynaguri, Dist. Jalpaiguri, West Bengal-735224',
    phones: ['9832068154', '8250205875'],
    email: 'dipakagarwal5810@gmail.com',
    state: 'West Bengal',
  },
  {
    id: 'lion-seema-goenka',
    role: 'DEPUTY COUNCIL TREASURER',
    roleType: 'deputy-treasurer',
    badgeBg: 'bg-[#701a75]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#701a75]',
    iconName: 'shield',
    name: 'Lion Seema Goenka',
    image: '/images/leaders/seema-goenka.jpg',
    fallbackImage: '/images/leaders/officer_7.jpg',
    address: 'VRS Commercials A.T. Road, Axis Bank Building, Guwahati-781001',
    phones: ['9954190002'],
    email: 'goenkaseema@gmail.com',
    state: 'Assam',
  },
  {
    id: 'lion-pradeep-ku-agrawal',
    role: 'DEPUTY COUNCIL SECRETARY',
    roleType: 'deputy-secretary',
    badgeBg: 'bg-[#047857]',
    badgeText: 'text-white',
    badgeBorder: 'border-[#047857]',
    iconName: 'file-text',
    name: 'Lion Pradeep Ku. Agrawal',
    image: '/images/leaders/pradeep-ku-agrawal.jpg',
    fallbackImage: '/images/leaders/pradeep-ku-agrawal.jpg',
    address: 'Shree Balaji Filling Station, Dhumabhata Road, PO-Patnagarh, Bolangir (Odisha)',
    phones: ['9937060320', '94373 67174'],
    email: 'pkbansall234@gmail.com',
    state: 'Odisha',
  },
];
