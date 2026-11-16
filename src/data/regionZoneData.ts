export interface ZoneData {
  zoneNumber: number;
  zoneName: string;
  chairpersonName: string;
  chairpersonClub: string;
  photoUrl: string;
  phone?: string;
  email?: string;
  clubs: {
    name: string;
    clubId: string;
    city: string;
  }[];
}

export interface RegionData {
  regionId: string;
  regionRoman: string;
  regionName: string;
  geographicalArea: string;
  chairpersonName: string;
  chairpersonClub: string;
  photoUrl: string;
  phone?: string;
  email?: string;
  totalClubsCount: number;
  zones: ZoneData[];
}

export const REGIONS_AND_ZONES_DATA: RegionData[] = [];

export interface OfficerPersonalInfo {
  memberId: string;
  dob: string;
  dom: string;
  spouse?: string;
  homeClub: string;
  address: string;
  mobile: string;
  email: string;
}

export interface RegionChairpersonOfficial {
  id: string;
  regionCode: string; // "Region-5"
  regionLabel: string; // "Region V"
  bannerTitle: string; // "REGION CHAIR PERSON (REGION-5)"
  name: string; // "Lion Suravi Das"
  designation: string; // "Region Chairperson (Region-5)"
  isMjf?: boolean;
  personalInfo: OfficerPersonalInfo;
  photoUrl?: string;
  pageCitation: string;
}

export interface ZoneChairpersonOfficial {
  id: string;
  zoneCode: string; // "Zone-I" | "Zone-II"
  zoneLabel: string; // "Zone I" | "Zone II"
  bannerTitle: string; // "Zone-I: Ln. Ipsita Panigrahi"
  name: string; // "Ln. Ipsita Panigrahi" | "Ln. Dr. Gouri Sankar Prasad Mishra, MJF"
  designation: string; // "Zone-I Chairperson" | "Zone-II Chairperson"
  isMjf?: boolean;
  personalInfo: OfficerPersonalInfo;
  clubs: string[];
  photoUrl?: string;
  pageCitation: string;
}

export interface RegionDirectorySectionData {
  regionNumber: number;
  regionCode: string;
  regionLabel: string;
  district: string;
  directoryYear: string;
  pageNumber: number;
  regionChairperson: RegionChairpersonOfficial;
  zoneChairpersons: ZoneChairpersonOfficial[];
}

export const ALL_REGIONS_DIRECTORY_DATA: RegionDirectorySectionData[] = [
  // REGION 1 (Page 127)
  {
    regionNumber: 1,
    regionCode: 'Region-1',
    regionLabel: 'Region I',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 127,
    regionChairperson: {
      id: 'rc-region-1-sanjukta-panda',
      regionCode: 'Region-1',
      regionLabel: 'Region I',
      bannerTitle: 'REGION CHAIR PERSON (REGION-1)',
      name: 'Lion Dr. Sanjukta Panda',
      designation: 'Region Chair Person (Region-1)',
      personalInfo: {
        memberId: '6259693',
        dob: '13th Aug.',
        dom: '4th March',
        spouse: 'Dilip Kumar Das',
        homeClub: 'Rayagada',
        address: 'Chamuriguda Street, Nawarangpur',
        mobile: '9439932012',
        email: 'sanjuktapanda13@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-rajendra-kumar-patra',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln Dr Rajendra Kumar Patra MJF',
        name: 'Ln Dr Rajendra Kumar Patra MJF',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: true,
        personalInfo: {
          memberId: '5368185',
          dob: '15th July',
          dom: '23rd Feb.',
          spouse: 'Ln swapna Patra',
          homeClub: 'Similiguda',
          address: 'At- Semiliguda 764036',
          mobile: '9437070065',
          email: 'rajupatro123@gmail.com'
        },
        clubs: ['LC SEMILIGUDA', 'LC KORAPUT', 'LC DAMANJODI'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-g-srinivasa-rao',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Ln G Srinivasa Rao',
        name: 'Ln G Srinivasa Rao',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '500768',
          dob: '26th Oct.',
          dom: '10th Mar.',
          spouse: 'Smt. Malati',
          homeClub: 'Rayagada',
          address: 'Rayagada',
          mobile: '9937060631',
          email: 'srinivas.ganteda@gmail.com'
        },
        clubs: ['LC JEYPUR', 'LC JEYPUR CRYSTAL', 'LC NAWARANGPUR', 'LC NAWARANGPUR ELITE'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 2 (Page 128)
  {
    regionNumber: 2,
    regionCode: 'Region-2',
    regionLabel: 'Region II',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 128,
    regionChairperson: {
      id: 'rc-region-2-dusmanta-mohanty',
      regionCode: 'Region-2',
      regionLabel: 'Region II',
      bannerTitle: 'REGION CHAIR PERSON (REGION-2)',
      name: 'Lion Dr. Dusmanta Ku. Mohanty',
      designation: 'Region Chair Person (Region-2)',
      personalInfo: {
        memberId: '2924873',
        dob: '29th March',
        dom: '26th June',
        spouse: 'Krishnapriya',
        homeClub: 'Rayagada Nagabali',
        address: 'Coopertive Colony, 1st Lane, Raygada',
        mobile: '9437863299',
        email: 'dusmantamohanty2@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-lal-bihari-lenka',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln. Lal Bihari Lenka',
        name: 'Ln. Lal Bihari Lenka',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '5137951',
          dob: '24th April',
          dom: '28th Jan.',
          spouse: 'Rina Rani',
          homeClub: 'Rayagada',
          address: 'Goutam Nagar, 5th Lane, Rayagada',
          mobile: '7978883703 / 9438402297',
          email: 'lalbiharilenka173@gmail.com'
        },
        clubs: ['LC RAYAGADA', 'LCR NAGABALI', 'LC MUNIGUDA', 'LC GUNUPUR KALINGA'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-g-rama-krishna',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Ln. G. Rama Krishna',
        name: 'Ln. G. Rama Krishna',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '27002896',
          dob: '26th Feb.',
          dom: '2nd May',
          spouse: 'G. Sridevi',
          homeClub: 'Rayagada Aparajita',
          address: 'A-8, 1st Floor, Balaji Towers, Kasturinagar, Rayagada-765001',
          mobile: '9124083399',
          email: 'gugg@gmail.com'
        },
        clubs: ['LC RAYAGADA APARAJITA', 'LC BERHAMPUR SILKS'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 3 (Page 129)
  {
    regionNumber: 3,
    regionCode: 'Region-3',
    regionLabel: 'Region III',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 129,
    regionChairperson: {
      id: 'rc-region-3-venkat-raman-murty',
      regionCode: 'Region-3',
      regionLabel: 'Region III',
      bannerTitle: 'REGION CHAIR PERSON (REGION-3)',
      name: 'Lion B. Venkat Raman Murty',
      designation: 'Region Chair Person (Region-3)',
      personalInfo: {
        memberId: '4705684',
        dob: '15th Mar.',
        dom: '1st Feb',
        spouse: 'B. Sujata',
        homeClub: 'Aska',
        address: 'Jyoti Traders, Aska',
        mobile: '9437263242',
        email: 'kodandul1968@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-nabin-chandra-satapathy',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln. Nabin Chandra Satapathy',
        name: 'Ln. Nabin Chandra Satapathy',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '5329495',
          dob: '15th Mar',
          dom: '—',
          spouse: 'Kabita',
          homeClub: 'LC Brahmapur',
          address: 'Flat No. 101, Maa Gouri Residency, Ramahari Nagar 2nd Line, BAM-1',
          mobile: '9777661191',
          email: 'nabincs@gmail.com'
        },
        clubs: ['LC BRAHMAPUR', 'LC BRAHMAPUR DIAMOND', 'LC BRAHMAPUR GALAXY', 'LC BERHAMPUR SILK'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-e-maheswari-dora',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Lion E. Maheswari Dora',
        name: 'Lion E. Maheswari Dora',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '5329169',
          dob: '10th June',
          dom: '13th April',
          spouse: 'A. Sitaram Dora',
          homeClub: 'Kabisurya Nagar',
          address: 'Main Road, Kabisurya Nagar',
          mobile: '7381664019',
          email: 'maheswaridora7612@gmail.com'
        },
        clubs: ['LC KABISURYA NAGAR', 'LC ASKA', 'LC SORODA', 'LC BERHAMPUR GOLD'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 4 (Page 130)
  {
    regionNumber: 4,
    regionCode: 'Region-4',
    regionLabel: 'Region IV',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 130,
    regionChairperson: {
      id: 'rc-region-4-kunal-kishore-das',
      regionCode: 'Region-4',
      regionLabel: 'Region IV',
      bannerTitle: 'REGION CHAIR PERSON (REGION-4)',
      name: 'Lion Kunal Kishore Das',
      designation: 'Region Chair Person (Region-4)',
      personalInfo: {
        memberId: '5281080',
        dob: '23rd Sept.',
        dom: '11th Dec.',
        spouse: 'Suchitra',
        homeClub: 'Bhubaneswar Nayapalli',
        address: 'Plot No-29, Sahidnagar, Bhubaneswar-751007',
        mobile: '9937014351',
        email: 'kunalkishoredas55@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-minakhi-mishra',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln Minakhi Mishra',
        name: 'Ln Minakhi Mishra',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '5530088',
          dob: '29th June',
          dom: '12th July',
          spouse: 'Lion Lalitendu Satapathy',
          homeClub: 'Bhubaneswar Youth',
          address: '601, Shaheed Nagar, Bhubaneswar-751007',
          mobile: '9777916966',
          email: 'minakhi.7890@gmail.com'
        },
        clubs: ['LCB YOUTH', 'LCB GEMINI', 'LCB JAJATI', 'LCB LAVENDER'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-purnima-rani-pradhan',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Ln. Purnima Rani Pradhan',
        name: 'Ln. Purnima Rani Pradhan',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '5853482',
          dob: '22nd May',
          dom: '—',
          spouse: '—',
          homeClub: 'LCB Premium',
          address: 'Arunastamba Appartment, AIIMS Road, Patrapada, BBSR-19',
          mobile: '9938746434',
          email: 'purnimaranipradhan@gmail.com'
        },
        clubs: ['LCB PREMIUM', 'LCB JURY', 'LCB LINGARAJ', 'LCB VIGNAN', 'LCB XAVERIAN'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 5 (Page 131)
  {
    regionNumber: 5,
    regionCode: 'Region-5',
    regionLabel: 'Region V',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 131,
    regionChairperson: {
      id: 'rc-region-5-suravi-das',
      regionCode: 'Region-5',
      regionLabel: 'Region V',
      bannerTitle: 'REGION CHAIR PERSON (REGION-5)',
      name: 'Lion Suravi Das',
      designation: 'Region Chair Person (Region-5)',
      personalInfo: {
        memberId: '3179527',
        dob: '25th Nov.',
        dom: '17th April',
        spouse: 'Ln. Subrat',
        homeClub: 'BBSR Lotus',
        address: '183/6 Gajapatinagar, BBSR-751005',
        mobile: '9937206936',
        email: 'dash.suravi@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-ipsita-panigrahi',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln. Ipsita Panigrahi',
        name: 'Ln. Ipsita Panigrahi',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '6155380',
          dob: '29th July',
          dom: '9th Dec',
          spouse: 'Amarjit Panigrahi',
          homeClub: 'Bhubaneswar Lotus',
          address: 'Plot No.3370, Lane-7, Hospital Road, Oldtown, Bhubaneswar-751002',
          mobile: '9692522340',
          email: 'ipsita.mishra29@gmail.com'
        },
        clubs: ['LCB LOTUS', 'LCB ANGEL', 'LCB NAYAPALLI', 'LCB SMILE', 'LCB INFINITY'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-dr-gouri-sankar-mishra',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Ln. Dr. Gouri Sankar Prasad Mishra, MJF',
        name: 'Ln. Dr. Gouri Sankar Prasad Mishra, MJF',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: true,
        personalInfo: {
          memberId: '6045081',
          dob: '30th April',
          dom: '22nd May',
          spouse: '—',
          homeClub: 'LCB Netaji',
          address: 'Plot No. 400/1067, Near Patia Saimandir, Bhubaneswar-751031',
          mobile: '9437232513',
          email: 'drgspmishra@gmail.com'
        },
        clubs: ['LCB NETAJI', 'LCB GEETEJ', 'LCB LEGEND'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 6 (Page 132)
  {
    regionNumber: 6,
    regionCode: 'Region-6',
    regionLabel: 'Region VI',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 132,
    regionChairperson: {
      id: 'rc-region-6-bipin-bihari-mishra',
      regionCode: 'Region-6',
      regionLabel: 'Region VI',
      bannerTitle: 'REGION CHAIR PERSON (REGION-6)',
      name: 'Lion Dr. Bipin Bihari Mishra, MJF',
      designation: 'Region Chair Person (Region-6)',
      isMjf: true,
      personalInfo: {
        memberId: '4636285',
        dob: '31st March',
        dom: '27th Feb.',
        spouse: 'Ln. Sukanti Mishra',
        homeClub: 'Bhubaneswar, Orissa',
        address: 'Plot No 106/2333, Sainik Nagar, Near P J Collage, Keshura, BBSR',
        mobile: '9324644591',
        email: 'bipinmishra7@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-prasanta-kumar-parida',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Ln. Prasanta Kumar Parida',
        name: 'Ln. Prasanta Kumar Parida',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '4261258',
          dob: '16th June',
          dom: '15th Feb',
          spouse: 'Ln. Harapriya Parida',
          homeClub: 'BBSR Odisha',
          address: 'Plot No. 902/1118, Laxmisagar, Nr. Laxmi Narayan Temple, BBSR-06',
          mobile: '9437300620 / 8249525003',
          email: 'prasantaparida.adv@gmail.com'
        },
        clubs: ['LCB ODISHA', 'LCB GREEN', 'LCB SURYAKSHETRA', 'LCB SG'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-deepak-kumar-jena',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Ln. Deepak Kumar Jena',
        name: 'Ln. Deepak Kumar Jena',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '26761234',
          dob: '10th May',
          dom: '1st July',
          spouse: 'Pramodini Jena',
          homeClub: 'LCB New Horizon',
          address: 'Matru Ashraya, Plot: 1211, Lane-2 Complex, BBSR',
          mobile: '9040020645',
          email: 'aurovision39@gmail.com'
        },
        clubs: ['LCB NEW HORIZON', 'LCB MAGNUM', 'LCB RAINBOW', 'LCB TEMPLE CITY'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  },

  // REGION 7 (Page 133)
  {
    regionNumber: 7,
    regionCode: 'Region-7',
    regionLabel: 'Region VII',
    district: 'DISTRICT 322C4',
    directoryYear: '2026-27',
    pageNumber: 133,
    regionChairperson: {
      id: 'rc-region-7-ranjan-kumar-mishra',
      regionCode: 'Region-7',
      regionLabel: 'Region VII',
      bannerTitle: 'REGION CHAIR PERSON (REGION-7)',
      name: 'Lion Ranjan Kumar Mishra, MJF',
      designation: 'Region Chair Person (Region-7)',
      isMjf: true,
      personalInfo: {
        memberId: '3786431',
        dob: '25th June',
        dom: '15th June',
        spouse: 'Ln. Kirti Khadanga',
        homeClub: 'LCB Pride',
        address: 'Plot No. N-6/469, IRC Village, BBSR',
        mobile: '7853003000',
        email: 'rangateball@gmail.com'
      },
      pageCitation: 'District Directory 2026-27'
    },
    zoneChairpersons: [
      {
        id: 'zc-zone-1-susen-ku-panda',
        zoneCode: 'Zone-I',
        zoneLabel: 'Zone I',
        bannerTitle: 'Zone-I: Lion Dr. Susen Ku. Panda',
        name: 'Lion Dr. Susen Ku. Panda',
        designation: 'Zone Chairperson (Zone-I)',
        isMjf: false,
        personalInfo: {
          memberId: '3224748',
          dob: '15th April',
          dom: '16th Feb',
          spouse: 'Mrs Sarita Acharya',
          homeClub: 'LCB City',
          address: 'A-48, Krishna Garden Complex, Ph-2, Jagamara, BBSR-751030',
          mobile: '9438012128',
          email: 'drsusen_panda@yahoo.com'
        },
        clubs: ['LCB CITY', 'LCB PRIDE', 'LCB BANKER', 'LCB ROYAL PRIDE'],
        pageCitation: 'District Directory 2026-27'
      },
      {
        id: 'zc-zone-2-shyam-prasad-chanduka',
        zoneCode: 'Zone-II',
        zoneLabel: 'Zone II',
        bannerTitle: 'Zone-II: Lion Shyam Prasad Chanduka',
        name: 'Lion Shyam Prasad Chanduka',
        designation: 'Zone Chairperson (Zone-II)',
        isMjf: false,
        personalInfo: {
          memberId: '2490168',
          dob: '20th Aug.',
          dom: '9th May',
          spouse: 'Krisba Chanduka',
          homeClub: 'LC Puri',
          address: 'Janta Enterpriser, Heragobiri Sabi, Puri-752001',
          mobile: '9861045251',
          email: 'sp.chanduka@gmail.com'
        },
        clubs: ['LC PURI', 'LCB LILY', 'LCB PROGRESSIVE'],
        pageCitation: 'District Directory 2026-27'
      }
    ]
  }
];

export const OFFICIAL_REGION_5_DIRECTORY = ALL_REGIONS_DIRECTORY_DATA[4];


