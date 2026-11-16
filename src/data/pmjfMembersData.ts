export interface PMJFMember {
  name: string;
  memberId: string;
  designation?: string;
  rawText?: string;
}

export interface PMJFClub {
  id: string;
  clubName: string;
  clubNumber: string;
  members: PMJFMember[];
}

export const PMJF_CLUBS_DATA: PMJFClub[] = [
  {
    id: 'pmjf-aska',
    clubName: 'ASKA',
    clubNumber: '40568',
    members: [
      { name: 'Ln. Prasant Kumar Tripathy', memberId: '550181', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-bankers',
    clubName: 'BHUBANESWAR BANKERS',
    clubNumber: '147958',
    members: [
      { name: 'Ln. Nirmal Kumar Behera', memberId: '2402648', designation: 'PP' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-city',
    clubName: 'BHUBANESWAR CITY',
    clubNumber: '64495',
    members: [
      { name: 'Ln. Purna Chandra Padhy', memberId: '1101181', designation: 'PDG' },
      { name: 'Hemant Kumar Khuntia', memberId: '2513031', designation: 'IPDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-daffodils',
    clubName: 'BHUBANESWAR DAFFODILS',
    clubNumber: '66315',
    members: [
      { name: 'Ln. Kalpana Biswal', memberId: '234754', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-lotus',
    clubName: 'BHUBANESWAR LOTUS',
    clubNumber: '61730',
    members: [
      { name: 'Ln. Anjali Chhotray', memberId: '837668', designation: 'PDG' },
      { name: 'Ln. Ameeta jena', memberId: '843065', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-magnum',
    clubName: 'BHUBANESWAR MAGNUM',
    clubNumber: '127996',
    members: [
      { name: 'Ln. Geeta Rani Padhi', memberId: '2395319', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-nayapalli',
    clubName: 'BHUBANESWAR NAYAPALLI',
    clubNumber: '139422',
    members: [
      { name: 'Ln. Akshay Khandelwal', memberId: '543316', designation: 'PP' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-premium',
    clubName: 'BHUBANESWAR PREMIUM',
    clubNumber: '150802',
    members: [
      { name: 'Pulin Bihari Jena', memberId: '6317056' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-sg',
    clubName: 'BHUBANESWAR SG',
    clubNumber: '82638',
    members: [
      { name: 'Ln. Mahendra Kumar Gupta', memberId: '543311', designation: 'PP' },
      { name: 'Ln. Padma Gupta', memberId: '1976978' },
      { name: 'Ln. Nirmal Kumar Patnaik', memberId: '548698', designation: 'PP' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-youth',
    clubName: 'BHUBANESWAR YOUTH',
    clubNumber: '67488',
    members: [
      { name: 'Ln. Suresh Chandra Nayak', memberId: '2731719', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-berhampur',
    clubName: 'BERHAMPUR',
    clubNumber: '117700',
    members: [
      { name: 'Ln. Harihara Dash', memberId: '3622910', designation: 'PDG' },
    ],
  },
  {
    id: 'pmjf-bhubaneswar-pride',
    clubName: 'BHUBANESWAR PRIDE',
    clubNumber: '105489',
    members: [
      { name: 'Ln. Mamata Bajapayi', memberId: '302176', designation: 'PP' },
    ],
  },
];
