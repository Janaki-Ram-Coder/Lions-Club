export interface MJFMember {
  name: string;
  memberId: string;
}

export interface MJFClub {
  id: string;
  clubName: string;
  clubNumber: string;
  members: MJFMember[];
}

export const MJF_CLUBS_DATA: MJFClub[] = [
  {
    id: 'berhampur-silks',
    clubName: 'BERHAMPUR SILKS',
    clubNumber: '53932',
    members: [
      { name: 'Kamal Kumari Deo', memberId: '3056562' },
      { name: 'Saraswati Patro', memberId: '456707' },
      { name: 'Gouri Patro', memberId: '3252645' },
    ],
  },
  {
    id: 'bhubaneswar-greater',
    clubName: 'BHUBANESWAR GREATER',
    clubNumber: '66733',
    members: [
      { name: 'Pratap Kumar Jena', memberId: '1891014' },
    ],
  },
  {
    id: 'bhubaneswar-bandhan',
    clubName: 'BHUBANESWAR BANDHAN',
    clubNumber: '104246',
    members: [
      { name: 'Jeevan Kumar Badhu', memberId: '532559' },
    ],
  },
  {
    id: 'bhubaneswar-pride',
    clubName: 'BHUBANESWAR PRIDE',
    clubNumber: '105489',
    members: [
      { name: 'Er. Mamta Bajpayee', memberId: '3002176' },
      { name: 'Er. Sudhamaya Bajapayi', memberId: '3002177' },
      { name: 'Samarendra Maharana', memberId: '4577764' },
      { name: 'Ranjan Kumar Mishra', memberId: '3786431' },
    ],
  },
  {
    id: 'bhubaneswar-bankers',
    clubName: 'BHUBANESWAR BANKERS',
    clubNumber: '147958',
    members: [
      { name: 'Nirmal Kumar Behera', memberId: '2402648' },
      { name: 'Maya Swain', memberId: '4583534' },
    ],
  },
  {
    id: 'bhubaneswar-city',
    clubName: 'BHUBANESWAR CITY',
    clubNumber: '64495',
    members: [
      { name: 'Srinibas Das', memberId: '2446637' },
      { name: 'Hemant Kumar Khuntia', memberId: '2513031' },
      { name: 'Ranjana Padhi', memberId: '3476234' },
      { name: 'Purna Chandra Padhy', memberId: '1101181' },
      { name: 'Susen Kumar Panda', memberId: '3224748' },
      { name: 'Bijoy Kumar Sahoo', memberId: '2833766' },
      { name: 'Jitendra Prasad Singh', memberId: '1101187' },
      { name: 'Dr. Ramesh Ch. Behera', memberId: '5137931' },
      { name: 'Dr. Suresh Sahu', memberId: '1101186' },
      { name: 'Sweta Das', memberId: '5700551' },
    ],
  },
  {
    id: 'bhubaneswar-crown',
    clubName: 'BHUBANESWAR CROWN',
    clubNumber: '66913',
    members: [
      { name: 'Rabindra Kumar Jena', memberId: '1346954' },
      { name: 'Gopinath Mohanty', memberId: '325884' },
      { name: 'Bijaya Mohapatra', memberId: '331259' },
      { name: 'Chandrabhan Patel', memberId: '2023026' },
    ],
  },
  {
    id: 'bhubaneswar-daffodils',
    clubName: 'BHUBANESWAR DAFFODILS',
    clubNumber: '66515',
    members: [
      { name: 'Kalpana Biswal', memberId: '2347594' },
    ],
  },
  {
    id: 'bhubaneswar-east',
    clubName: 'BHUBANESWAR EAST',
    clubNumber: '109906',
    members: [
      { name: 'Manoj Kumar Biswal', memberId: '3155224' },
    ],
  },
  {
    id: 'bhubaneswar-gemini',
    clubName: 'BHUBANESWAR GEMINI',
    clubNumber: '104459',
    members: [
      { name: 'U S Pattnaik', memberId: '2939756' },
    ],
  },
  {
    id: 'bhubaneswar-kalinga',
    clubName: 'BHUBANESWAR KALINGA',
    clubNumber: '107722',
    members: [
      { name: 'Aditya Tripathy', memberId: '3805840' },
    ],
  },
  {
    id: 'bhubaneswar-legends',
    clubName: 'BHUBANESWAR LEGENDS',
    clubNumber: '142169',
    members: [
      { name: 'Kishore Kumar Mishra', memberId: '3774171' },
    ],
  },
  {
    id: 'bhubaneswar-lily',
    clubName: 'BHUBANESWAR LILY',
    clubNumber: '117698',
    members: [
      { name: 'Biswanath Mohanty', memberId: '2347098' },
    ],
  },
  {
    id: 'bhubaneswar-lotus',
    clubName: 'BHUBANESWAR LOTUS',
    clubNumber: '61730',
    members: [
      { name: 'Minati Behera', memberId: '950829' },
      { name: 'Anjali Chhotray', memberId: '837668' },
      { name: 'Meenakshi Das', memberId: '4146666' },
    ],
  },
  {
    id: 'bhubaneswar-magnum',
    clubName: 'BHUBANESWAR MAGNUM',
    clubNumber: '127496',
    members: [
      { name: 'Samidha Mahapatra', memberId: '4655736' },
    ],
  },
  {
    id: 'bhubaneswar-medicon',
    clubName: 'BHUBANESWAR MEDICON',
    clubNumber: '150262',
    members: [
      { name: 'Satya Narayan Routray', memberId: '5819308' },
    ],
  },
  {
    id: 'bhubaneswar-navapalli',
    clubName: 'BHUBANESWAR NAVAPALLI',
    clubNumber: '134421',
    members: [
      { name: 'Akshay Khandelwal', memberId: '543316' },
      { name: 'Pradipta Mohanty', memberId: '543321' },
      { name: 'Latatendu Patra', memberId: '5217672' },
      { name: 'Pramod Patro', memberId: '5287354' },
      { name: 'Biswanath Pattnaik', memberId: '2068647' },
    ],
  },
  {
    id: 'bhubaneswar-new-horizon',
    clubName: 'BHUBANESWAR NEW HORIZON',
    clubNumber: '157044',
    members: [
      { name: 'Er. Ajay Kumar Mahapatra', memberId: '6315141' },
    ],
  },
  {
    id: 'bhubaneswar-orissa',
    clubName: 'BHUBANESWAR ORISSA',
    clubNumber: '29182',
    members: [
      { name: 'Chittaranjan Biswal', memberId: '3470486' },
      { name: 'Nikunj Chhotray', memberId: '532568' },
      { name: 'Dhiren Kumar Dibai', memberId: '337943' },
      { name: 'Surendra K Jhunjhunwala', memberId: '543315' },
      { name: 'Binod Kumar Khandelwal', memberId: '4982264' },
      { name: 'Bipin Bihari Mishra', memberId: '2911286' },
      { name: 'Sukanti Mishra', memberId: '4061114' },
      { name: 'Suresh Ch. Mohapatra', memberId: '1435290' },
      { name: 'Bijon Bihari Nayak', memberId: '548690' },
      { name: 'Brajendra Narayan Pattnaik', memberId: '548694' },
      { name: 'Ashok Agarwal', memberId: '3583654' },
    ],
  },
  {
    id: 'brahmapur-colors',
    clubName: 'BRAHMAPUR COLORS',
    clubNumber: '120385',
    members: [
      { name: 'Amravati Epari', memberId: '3820235' },
    ],
  },
  {
    id: 'brahmapur-galaxy',
    clubName: 'BRAHMAPUR GALAXY',
    clubNumber: '117691',
    members: [
      { name: 'Suresh Chandra Padhi', memberId: '4861039' },
    ],
  },
  {
    id: 'brahmapur-gold',
    clubName: 'BRAHMAPUR GOLD',
    clubNumber: '121009',
    members: [
      { name: 'Narsu Jena', memberId: '5074386' },
      { name: 'Sangeeta Babu', memberId: '4949149' },
    ],
  },
  {
    id: 'brahmapur',
    clubName: 'BRAHMAPUR',
    clubNumber: '117700',
    members: [
      { name: 'Shribath Dalai', memberId: '2766219' },
      { name: 'Harioh Ch. Das', memberId: '3622910' },
      { name: 'Anjali Mohapatra', memberId: '4897966' },
      { name: 'Suresh Kumar Padhy', memberId: '2020088' },
      { name: 'Pradipta Kumar Panda', memberId: '2020089' },
      { name: 'E. Patmanabha Rao', memberId: '360220' },
      { name: 'Latatendu Samanta', memberId: '3622917' },
      { name: 'Umasankar Panigrahi', memberId: '4656073' },
      { name: 'Arun Prasad Panda', memberId: '4797958' },
      { name: 'Sabita Kumari Panigrahi', memberId: '5453491' },
    ],
  },
  {
    id: 'jeypore',
    clubName: 'JEYPORE',
    clubNumber: '42889',
    members: [
      { name: 'G Vasanta Rao', memberId: '2659508' },
    ],
  },
  {
    id: 'kabisuryanagar',
    clubName: 'KABISURYANAGAR',
    clubNumber: '56402',
    members: [
      { name: 'Dillip Kumar Khanduala', memberId: '4649121' },
      { name: 'Bhagirathi Satapathy', memberId: '1102335' },
    ],
  },
  {
    id: 'nowrangpur',
    clubName: 'NOWRANGPUR',
    clubNumber: '45961',
    members: [
      { name: 'Dillip Dash', memberId: '631013' },
      { name: 'Jagannath Mohapatro', memberId: '4024849' },
      { name: 'I.V. Koteswar Rao', memberId: '636388' },
    ],
  },
  {
    id: 'puri',
    clubName: 'PURI',
    clubNumber: '31611',
    members: [
      { name: 'Bijoy Kumar Das', memberId: '3156026' },
      { name: 'Anil Kumar Dash', memberId: '3803586' },
      { name: 'B K Panda', memberId: '1324011' },
      { name: 'Bhaskar Kumar Patra', memberId: '1324014' },
      { name: 'Rudra Narayan Rath', memberId: '4890240' },
    ],
  },
  {
    id: 'rayagada',
    clubName: 'RAYAGADA',
    clubNumber: '12568',
    members: [
      { name: 'N K Das', memberId: '484642' },
      { name: 'Aswini Kumar Dash', memberId: '3981649' },
      { name: 'Chandramouli Ladi', memberId: '4404869' },
      { name: 'Veera Babu Sravanm', memberId: '5609643' },
    ],
  },
  {
    id: 'semiliguda',
    clubName: 'SEMILIGUDA',
    clubNumber: '89306',
    members: [
      { name: 'Anand Ku. Patwania', memberId: '2411324' },
      { name: 'S Kamal', memberId: '2999602' },
      { name: 'Rajendra Kumar Patra', memberId: '5368185' },
      { name: 'Sanat Kumar Sahu', memberId: '5086161' },
    ],
  },
];
