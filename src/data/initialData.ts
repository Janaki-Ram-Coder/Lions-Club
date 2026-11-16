import { District, AreaLocation, Club, Member, DistrictLeader, WelfareProject, NewsItem, EventItem, ReportDocument } from '../types';
import {
  BERHAMPUR_GOLD_CLUB,
  BERHAMPUR_GOLD_CLUB_OFFICERS,
  BERHAMPUR_GOLD_MEMBERS
} from './berhampurGoldData';
import {
  BERHAMPUR_SILK_CLUB,
  BERHAMPUR_SILK_CLUB_OFFICERS,
  BERHAMPUR_SILK_MEMBERS
} from './berhampurSilkData';
import {
  BHUBANESWAR_BANKERS_CLUB,
  BHUBANESWAR_BANKERS_CLUB_OFFICERS,
  BHUBANESWAR_BANKERS_MEMBERS
} from './bhubaneswarBankersData';
import {
  BHUBANESWAR_CITY_CLUB,
  BHUBANESWAR_CITY_CLUB_OFFICERS,
  BHUBANESWAR_CITY_MEMBERS
} from './bhubaneswarCityData';
import {
  BHUBANESWAR_GEETEJ_CLUB,
  BHUBANESWAR_GEETEJ_CLUB_OFFICERS,
  BHUBANESWAR_GEETEJ_MEMBERS
} from './bhubaneswarGeetejData';
import {
  BHUBANESWAR_GEMINI_CLUB,
  BHUBANESWAR_GEMINI_CLUB_OFFICERS,
  BHUBANESWAR_GEMINI_MEMBERS
} from './bhubaneswarGeminiData';
import {
  BHUBANESWAR_GREEN_CLUB,
  BHUBANESWAR_GREEN_CLUB_OFFICERS,
  BHUBANESWAR_GREEN_MEMBERS
} from './bhubaneswarGreenData';
import {
  BHUBANESWAR_JAJATI_CLUB,
  BHUBANESWAR_JAJATI_CLUB_OFFICERS,
  BHUBANESWAR_JAJATI_MEMBERS
} from './bhubaneswarJajatiData';
import {
  BHUBANESWAR_LEGENDS_CLUB,
  BHUBANESWAR_LEGENDS_CLUB_OFFICERS,
  BHUBANESWAR_LEGENDS_MEMBERS
} from './bhubaneswarLegendsData';
import {
  BHUBANESWAR_LILY_CLUB,
  BHUBANESWAR_LILY_CLUB_OFFICERS,
  BHUBANESWAR_LILY_MEMBERS
} from './bhubaneswarLilyData';
import {
  BHUBANESWAR_LINGARAJ_CLUB,
  BHUBANESWAR_LINGARAJ_CLUB_OFFICERS,
  BHUBANESWAR_LINGARAJ_MEMBERS
} from './bhubaneswarLingarajData';
import {
  BHUBANESWAR_LOTUS_CLUB,
  BHUBANESWAR_LOTUS_CLUB_OFFICERS,
  BHUBANESWAR_LOTUS_MEMBERS
} from './bhubaneswarLotusData';
import {
  BHUBANESWAR_MAGNUM_CLUB,
  BHUBANESWAR_MAGNUM_CLUB_OFFICERS,
  BHUBANESWAR_MAGNUM_MEMBERS
} from './bhubaneswarMagnumData';
import {
  BHUBANESWAR_NAYAPALLI_CLUB,
  BHUBANESWAR_NAYAPALLI_CLUB_OFFICERS,
  BHUBANESWAR_NAYAPALLI_MEMBERS
} from './bhubaneswarNayapalliData';
import {
  BHUBANESWAR_NETAJI_CLUB,
  BHUBANESWAR_NETAJI_CLUB_OFFICERS,
  BHUBANESWAR_NETAJI_MEMBERS
} from './bhubaneswarNetajiData';
import {
  BHUBANESWAR_NEW_HORIZON_CLUB,
  BHUBANESWAR_NEW_HORIZON_CLUB_OFFICERS,
  BHUBANESWAR_NEW_HORIZON_MEMBERS
} from './bhubaneswarNewHorizonData';
import {
  BHUBANESWAR_ORISSA_CLUB,
  BHUBANESWAR_ORISSA_CLUB_OFFICERS,
  BHUBANESWAR_ORISSA_MEMBERS
} from './bhubaneswarOrissaData';
import {
  BHUBANESWAR_PREMIUM_CLUB,
  BHUBANESWAR_PREMIUM_CLUB_OFFICERS,
  BHUBANESWAR_PREMIUM_MEMBERS
} from './bhubaneswarPremiumData';
import {
  BHUBANESWAR_PRIDE_CLUB,
  BHUBANESWAR_PRIDE_CLUB_OFFICERS,
  BHUBANESWAR_PRIDE_MEMBERS
} from './bhubaneswarPrideData';
import {
  BHUBANESWAR_PROGRESSIVE_CLUB,
  BHUBANESWAR_PROGRESSIVE_CLUB_OFFICERS,
  BHUBANESWAR_PROGRESSIVE_MEMBERS
} from './bhubaneswarProgressiveData';
import {
  BHUBANESWAR_RAINBOW_CLUB,
  BHUBANESWAR_RAINBOW_CLUB_OFFICERS,
  BHUBANESWAR_RAINBOW_MEMBERS
} from './bhubaneswarRainbowData';
import {
  BHUBANESWAR_ANGELS_CLUB,
  BHUBANESWAR_ANGELS_CLUB_OFFICERS,
  BHUBANESWAR_ANGELS_MEMBERS
} from './bhubaneswarAngelsData';
import {
  BHUBANESWAR_INFINITY_CLUB,
  BHUBANESWAR_INFINITY_CLUB_OFFICERS,
  BHUBANESWAR_INFINITY_MEMBERS
} from './bhubaneswarInfinityData';
import {
  BHUBANESWAR_JURY_CLUB,
  BHUBANESWAR_JURY_CLUB_OFFICERS,
  BHUBANESWAR_JURY_MEMBERS
} from './bhubaneswarJuryData';
import {
  BHUBANESWAR_LAVENDER_CLUB,
  BHUBANESWAR_LAVENDER_CLUB_OFFICERS,
  BHUBANESWAR_LAVENDER_MEMBERS
} from './bhubaneswarLavenderData';
import {
  BHUBANESWAR_ROYAL_PRIDE_CLUB,
  BHUBANESWAR_ROYAL_PRIDE_CLUB_OFFICERS,
  BHUBANESWAR_ROYAL_PRIDE_MEMBERS
} from './bhubaneswarRoyalPrideData';
import {
  BHUBANESWAR_SG_CLUB,
  BHUBANESWAR_SG_CLUB_OFFICERS,
  BHUBANESWAR_SG_MEMBERS
} from './bhubaneswarSgData';
import {
  BHUBANESWAR_SMILE_CLUB,
  BHUBANESWAR_SMILE_CLUB_OFFICERS,
  BHUBANESWAR_SMILE_MEMBERS
} from './bhubaneswarSmileData';
import {
  BHUBANESWAR_SURYAKHETRA_CLUB,
  BHUBANESWAR_SURYAKHETRA_CLUB_OFFICERS,
  BHUBANESWAR_SURYAKHETRA_MEMBERS
} from './bhubaneswarSuryakhetraData';
import {
  BHUBANESWAR_TEMPLECITY_CLUB,
  BHUBANESWAR_TEMPLECITY_CLUB_OFFICERS,
  BHUBANESWAR_TEMPLECITY_MEMBERS
} from './bhubaneswarTemplecityData';
import {
  BHUBANESWAR_VIGNAN_CLUB,
  BHUBANESWAR_VIGNAN_CLUB_OFFICERS,
  BHUBANESWAR_VIGNAN_MEMBERS
} from './bhubaneswarVignanData';
import {
  BHUBANESWAR_XAVIERIAN_CLUB,
  BHUBANESWAR_XAVIERIAN_CLUB_OFFICERS,
  BHUBANESWAR_XAVIERIAN_MEMBERS
} from './bhubaneswarXavierianData';
import {
  BHUBANESWAR_YOUTH_CLUB,
  BHUBANESWAR_YOUTH_CLUB_OFFICERS,
  BHUBANESWAR_YOUTH_MEMBERS
} from './bhubaneswarYouthData';
import {
  BRAHMAPUR_CLUB,
  BRAHMAPUR_CLUB_OFFICERS,
  BRAHMAPUR_MEMBERS
} from './brahmapurData';
import {
  BRAHMAPUR_DIAMOND_CLUB,
  BRAHMAPUR_DIAMOND_CLUB_OFFICERS,
  BRAHMAPUR_DIAMOND_MEMBERS
} from './brahmapurDiamondData';
import {
  BRAHMAPUR_GALAXY_CLUB,
  BRAHMAPUR_GALAXY_CLUB_OFFICERS,
  BRAHMAPUR_GALAXY_MEMBERS
} from './brahmapurGalaxyData';
import {
  BRAHMAPUR_TECHNO_CLUB,
  BRAHMAPUR_TECHNO_CLUB_OFFICERS,
  BRAHMAPUR_TECHNO_MEMBERS
} from './brahmapurTechnoData';
import {
  DAMANJODI_CLUB,
  DAMANJODI_CLUB_OFFICERS,
  DAMANJODI_MEMBERS
} from './damanjodiData';
import {
  GUNUPUR_BANSADHARA_CLUB,
  GUNUPUR_BANSADHARA_CLUB_OFFICERS,
  GUNUPUR_BANSADHARA_MEMBERS
} from './gunupurBansadharaData';
import {
  GUNUPUR_KALINGA_CLUB,
  GUNUPUR_KALINGA_CLUB_OFFICERS,
  GUNUPUR_KALINGA_MEMBERS
} from './gunupurKalingaData';
import {
  JEYPORE_CRYSTAL_CLUB,
  JEYPORE_CRYSTAL_CLUB_OFFICERS,
  JEYPORE_CRYSTAL_MEMBERS
} from './jeyporeCrystalData';
import {
  JEYPORE_CLUB,
  JEYPORE_CLUB_OFFICERS,
  JEYPORE_MEMBERS
} from './jeyporeData';
import {
  KABISURYANAGAR_CLUB,
  KABISURYANAGAR_CLUB_OFFICERS,
  KABISURYANAGAR_MEMBERS
} from './kabisuryanagarData';
import {
  KORAPUT_CLUB,
  KORAPUT_CLUB_OFFICERS,
  KORAPUT_MEMBERS
} from './koraputData';
import {
  LEO_BHUBANESWAR_CITY_CLUB,
  LEO_BHUBANESWAR_CITY_CLUB_OFFICERS,
  LEO_BHUBANESWAR_CITY_MEMBERS
} from './leoBhubaneswarCityData';
import {
  LEO_BHUBANESWAR_VIBRANTZ_CLUB,
  LEO_BHUBANESWAR_VIBRANTZ_CLUB_OFFICERS,
  LEO_BHUBANESWAR_VIBRANTZ_MEMBERS
} from './leoBhubaneswarVibrantzData';
import {
  MUNIGUDA_CLUB,
  MUNIGUDA_CLUB_OFFICERS,
  MUNIGUDA_MEMBERS
} from './munigudaData';
import {
  NABARANGPUR_ELITE_CLUB,
  NABARANGPUR_ELITE_CLUB_OFFICERS,
  NABARANGPUR_ELITE_MEMBERS
} from './nabarangpurEliteData';
import {
  NAWARANGPUR_CLUB,
  NAWARANGPUR_CLUB_OFFICERS,
  NAWARANGPUR_MEMBERS
} from './nawarangpurData';
import {
  PURI_CLUB,
  PURI_CLUB_OFFICERS,
  PURI_MEMBERS
} from './puriData';
import {
  RAYAGADA_APARAJITA_CLUB,
  RAYAGADA_APARAJITA_CLUB_OFFICERS,
  RAYAGADA_APARAJITA_MEMBERS
} from './rayagadaAparajitaData';
import {
  RAYAGADA_CLUB,
  RAYAGADA_CLUB_OFFICERS,
  RAYAGADA_MEMBERS
} from './rayagadaData';
import {
  RAYAGADA_NAGABALI_CLUB,
  RAYAGADA_NAGABALI_CLUB_OFFICERS,
  RAYAGADA_NAGABALI_MEMBERS
} from './rayagadaNagabaliData';
import {
  SEMILIGUDA_CLUB,
  SEMILIGUDA_CLUB_OFFICERS,
  SEMILIGUDA_MEMBERS
} from './semiligudaData';
import {
  SURADA_CLUB,
  SURADA_CLUB_OFFICERS,
  SURADA_MEMBERS
} from './suradaData';

export {
  BERHAMPUR_GOLD_CLUB,
  BERHAMPUR_GOLD_CLUB_OFFICERS,
  BERHAMPUR_GOLD_MEMBERS,
  BERHAMPUR_SILK_CLUB,
  BERHAMPUR_SILK_CLUB_OFFICERS,
  BERHAMPUR_SILK_MEMBERS,
  BHUBANESWAR_BANKERS_CLUB,
  BHUBANESWAR_BANKERS_CLUB_OFFICERS,
  BHUBANESWAR_BANKERS_MEMBERS,
  BHUBANESWAR_CITY_CLUB,
  BHUBANESWAR_CITY_CLUB_OFFICERS,
  BHUBANESWAR_CITY_MEMBERS,
  BHUBANESWAR_GEETEJ_CLUB,
  BHUBANESWAR_GEETEJ_CLUB_OFFICERS,
  BHUBANESWAR_GEETEJ_MEMBERS,
  BHUBANESWAR_GEMINI_CLUB,
  BHUBANESWAR_GEMINI_CLUB_OFFICERS,
  BHUBANESWAR_GEMINI_MEMBERS,
  BHUBANESWAR_GREEN_CLUB,
  BHUBANESWAR_GREEN_CLUB_OFFICERS,
  BHUBANESWAR_GREEN_MEMBERS,
  BHUBANESWAR_JAJATI_CLUB,
  BHUBANESWAR_JAJATI_CLUB_OFFICERS,
  BHUBANESWAR_JAJATI_MEMBERS,
  BHUBANESWAR_LEGENDS_CLUB,
  BHUBANESWAR_LEGENDS_CLUB_OFFICERS,
  BHUBANESWAR_LEGENDS_MEMBERS,
  BHUBANESWAR_LILY_CLUB,
  BHUBANESWAR_LILY_CLUB_OFFICERS,
  BHUBANESWAR_LILY_MEMBERS,
  BHUBANESWAR_LINGARAJ_CLUB,
  BHUBANESWAR_LINGARAJ_CLUB_OFFICERS,
  BHUBANESWAR_LINGARAJ_MEMBERS,
  BHUBANESWAR_LOTUS_CLUB,
  BHUBANESWAR_LOTUS_CLUB_OFFICERS,
  BHUBANESWAR_LOTUS_MEMBERS,
  BHUBANESWAR_MAGNUM_CLUB,
  BHUBANESWAR_MAGNUM_CLUB_OFFICERS,
  BHUBANESWAR_MAGNUM_MEMBERS,
  BHUBANESWAR_NAYAPALLI_CLUB,
  BHUBANESWAR_NAYAPALLI_CLUB_OFFICERS,
  BHUBANESWAR_NAYAPALLI_MEMBERS,
  BHUBANESWAR_NETAJI_CLUB,
  BHUBANESWAR_NETAJI_CLUB_OFFICERS,
  BHUBANESWAR_NETAJI_MEMBERS,
  BHUBANESWAR_NEW_HORIZON_CLUB,
  BHUBANESWAR_NEW_HORIZON_CLUB_OFFICERS,
  BHUBANESWAR_NEW_HORIZON_MEMBERS,
  BHUBANESWAR_ORISSA_CLUB,
  BHUBANESWAR_ORISSA_CLUB_OFFICERS,
  BHUBANESWAR_ORISSA_MEMBERS,
  BHUBANESWAR_PREMIUM_CLUB,
  BHUBANESWAR_PREMIUM_CLUB_OFFICERS,
  BHUBANESWAR_PREMIUM_MEMBERS,
  BHUBANESWAR_PRIDE_CLUB,
  BHUBANESWAR_PRIDE_CLUB_OFFICERS,
  BHUBANESWAR_PRIDE_MEMBERS,
  BHUBANESWAR_PROGRESSIVE_CLUB,
  BHUBANESWAR_PROGRESSIVE_CLUB_OFFICERS,
  BHUBANESWAR_PROGRESSIVE_MEMBERS,
  BHUBANESWAR_RAINBOW_CLUB,
  BHUBANESWAR_RAINBOW_CLUB_OFFICERS,
  BHUBANESWAR_RAINBOW_MEMBERS,
  BHUBANESWAR_ANGELS_CLUB,
  BHUBANESWAR_ANGELS_CLUB_OFFICERS,
  BHUBANESWAR_ANGELS_MEMBERS,
  BHUBANESWAR_INFINITY_CLUB,
  BHUBANESWAR_INFINITY_CLUB_OFFICERS,
  BHUBANESWAR_INFINITY_MEMBERS,
  BHUBANESWAR_JURY_CLUB,
  BHUBANESWAR_JURY_CLUB_OFFICERS,
  BHUBANESWAR_JURY_MEMBERS,
  BHUBANESWAR_LAVENDER_CLUB,
  BHUBANESWAR_LAVENDER_CLUB_OFFICERS,
  BHUBANESWAR_LAVENDER_MEMBERS,
  BHUBANESWAR_ROYAL_PRIDE_CLUB,
  BHUBANESWAR_ROYAL_PRIDE_CLUB_OFFICERS,
  BHUBANESWAR_ROYAL_PRIDE_MEMBERS,
  BHUBANESWAR_SG_CLUB,
  BHUBANESWAR_SG_CLUB_OFFICERS,
  BHUBANESWAR_SG_MEMBERS,
  BHUBANESWAR_SMILE_CLUB,
  BHUBANESWAR_SMILE_CLUB_OFFICERS,
  BHUBANESWAR_SMILE_MEMBERS,
  BHUBANESWAR_SURYAKHETRA_CLUB,
  BHUBANESWAR_SURYAKHETRA_CLUB_OFFICERS,
  BHUBANESWAR_SURYAKHETRA_MEMBERS,
  BHUBANESWAR_TEMPLECITY_CLUB,
  BHUBANESWAR_TEMPLECITY_CLUB_OFFICERS,
  BHUBANESWAR_TEMPLECITY_MEMBERS,
  BHUBANESWAR_VIGNAN_CLUB,
  BHUBANESWAR_VIGNAN_CLUB_OFFICERS,
  BHUBANESWAR_VIGNAN_MEMBERS,
  BHUBANESWAR_XAVIERIAN_CLUB,
  BHUBANESWAR_XAVIERIAN_CLUB_OFFICERS,
  BHUBANESWAR_XAVIERIAN_MEMBERS,
  BHUBANESWAR_YOUTH_CLUB,
  BHUBANESWAR_YOUTH_CLUB_OFFICERS,
  BHUBANESWAR_YOUTH_MEMBERS,
  BRAHMAPUR_CLUB,
  BRAHMAPUR_CLUB_OFFICERS,
  BRAHMAPUR_MEMBERS,
  BRAHMAPUR_DIAMOND_CLUB,
  BRAHMAPUR_DIAMOND_CLUB_OFFICERS,
  BRAHMAPUR_DIAMOND_MEMBERS,
  BRAHMAPUR_GALAXY_CLUB,
  BRAHMAPUR_GALAXY_CLUB_OFFICERS,
  BRAHMAPUR_GALAXY_MEMBERS,
  BRAHMAPUR_TECHNO_CLUB,
  BRAHMAPUR_TECHNO_CLUB_OFFICERS,
  BRAHMAPUR_TECHNO_MEMBERS,
  DAMANJODI_CLUB,
  DAMANJODI_CLUB_OFFICERS,
  DAMANJODI_MEMBERS,
  GUNUPUR_BANSADHARA_CLUB,
  GUNUPUR_BANSADHARA_CLUB_OFFICERS,
  GUNUPUR_BANSADHARA_MEMBERS,
  GUNUPUR_KALINGA_CLUB,
  GUNUPUR_KALINGA_CLUB_OFFICERS,
  GUNUPUR_KALINGA_MEMBERS,
  JEYPORE_CRYSTAL_CLUB,
  JEYPORE_CRYSTAL_CLUB_OFFICERS,
  JEYPORE_CRYSTAL_MEMBERS,
  JEYPORE_CLUB,
  JEYPORE_CLUB_OFFICERS,
  JEYPORE_MEMBERS,
  KABISURYANAGAR_CLUB,
  KABISURYANAGAR_CLUB_OFFICERS,
  KABISURYANAGAR_MEMBERS,
  KORAPUT_CLUB,
  KORAPUT_CLUB_OFFICERS,
  KORAPUT_MEMBERS,
  LEO_BHUBANESWAR_CITY_CLUB,
  LEO_BHUBANESWAR_CITY_CLUB_OFFICERS,
  LEO_BHUBANESWAR_CITY_MEMBERS,
  LEO_BHUBANESWAR_VIBRANTZ_CLUB,
  LEO_BHUBANESWAR_VIBRANTZ_CLUB_OFFICERS,
  LEO_BHUBANESWAR_VIBRANTZ_MEMBERS,
  MUNIGUDA_CLUB,
  MUNIGUDA_CLUB_OFFICERS,
  MUNIGUDA_MEMBERS,
  NABARANGPUR_ELITE_CLUB,
  NABARANGPUR_ELITE_CLUB_OFFICERS,
  NABARANGPUR_ELITE_MEMBERS,
  NAWARANGPUR_CLUB,
  NAWARANGPUR_CLUB_OFFICERS,
  NAWARANGPUR_MEMBERS,
  PURI_CLUB,
  PURI_CLUB_OFFICERS,
  PURI_MEMBERS,
  RAYAGADA_APARAJITA_CLUB,
  RAYAGADA_APARAJITA_CLUB_OFFICERS,
  RAYAGADA_APARAJITA_MEMBERS,
  RAYAGADA_CLUB,
  RAYAGADA_CLUB_OFFICERS,
  RAYAGADA_MEMBERS,
  RAYAGADA_NAGABALI_CLUB,
  RAYAGADA_NAGABALI_CLUB_OFFICERS,
  RAYAGADA_NAGABALI_MEMBERS,
  SEMILIGUDA_CLUB,
  SEMILIGUDA_CLUB_OFFICERS,
  SEMILIGUDA_MEMBERS,
  SURADA_CLUB,
  SURADA_CLUB_OFFICERS,
  SURADA_MEMBERS
};

export const INITIAL_DISTRICT: District = {
  id: 'district-322c4',
  name: 'Lions Clubs District 322C4',
  code: '322C4',
  tagline: 'We Serve. We Change Lives.',
  description: 'Lions Clubs International District 322C4 is a premier humanitarian service district comprising vibrant chartered clubs across Odisha. We are committed to uplifting lives through impactful service in diabetes, vision, hunger, environment, childhood cancer, disaster relief, and youth empowerment.',
  establishedYear: 1978,
  totalClubs: 56,
  totalMembers: 1811,
  totalProjects: 0,
  peopleServed: 35000,
  headquarters: 'District Secretariat, Lions Bhavan, Odisha'
};

export const INITIAL_AREAS: AreaLocation[] = [
  { id: 'aska', name: 'Aska', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 1, description: 'Historic industrial and cultural hub of Ganjam district, home to Lions Club of Aska (Chartered 1981).' },
  { id: 'berhampur', name: 'Berhampur', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 6, description: 'Silk City of southern Odisha and dynamic humanitarian hub, home to Lions Club of Berhampur Gold, Berhampur Silk, Brahmapur, Brahmapur Diamond, Brahmapur Galaxy, and Brahmapur Techno.' },
  { id: 'ganjam', name: 'Ganjam', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 2, description: 'Southern coastal region leading in community service and health outreach, including Lions Club of Kabisuryanagar and Lions Club of Surada.' },
  { id: 'rayagada', name: 'Rayagada', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 6, description: 'Eastern Ghats hub of vibrant Lions community service with medical outreach across Rayagada, Rayagada Aparajita, Rayagada Nagabali, Gunupur Bansadhara, Gunupur Kalinga, and Muniguda.' },
  { id: 'bhubaneswar', name: 'Bhubaneswar', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 33, description: 'Capital city zone with 33 vibrant chartered Lions and Leo clubs serving healthcare, education, hunger relief, vision, and youth empowerment.' },
  { id: 'koraput', name: 'Koraput', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 5, description: 'Tribal heartland home to Lions Club of Koraput, Damanjodi, Jeypore, Jeypore Crystal, and Semiliguda.' },
  { id: 'nabarangpur', name: 'Nabarangpur', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 2, description: 'Southern Odisha growth corridor home to Lions Club of Nabarangpur Elite and Lions Club of Nawarangpur.' },
  { id: 'puri', name: 'Puri', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 1, description: 'Sacred coastal heritage city home to Lions Club of Puri.' },
  { id: 'cuttack', name: 'Cuttack', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Historic Millennium city with premier community welfare initiatives.' },
  { id: 'kandhamal', name: 'Kandhamal', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Highland district pioneering rural education and environmental care.' },
  { id: 'gajapati', name: 'Gajapati', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Border district focused on maternal care and vocational training.' },
  { id: 'jagatsinghpur', name: 'Jagatsinghpur', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Coastal district renowned for disaster preparedness.' },
  { id: 'jajpur', name: 'Jajpur', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Heritage zone championing youth literacy and elderly support.' },
  { id: 'jharsuguda', name: 'Jharsuguda', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Industrial city active in healthcare and blood donation.' },
  { id: 'kalahandi', name: 'Kalahandi', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Agrarian region with rural drinking water and relief kitchens.' },
  { id: 'kendrapara', name: 'Kendrapara', districtId: 'district-322c4', districtName: 'Odisha District 322C4', clubCount: 0, description: 'Estuary zone leading mangrove afforestation and child welfare.' },
];

// Official Club Officers for Lions Club of Aska (Image 2)
export const ASKA_CLUB_OFFICERS = [
  {
    role: 'PRESIDENT',
    name: 'Lion P. Sudhakar Patro',
    memberId: '544804',
    dob: '3rd December',
    dom: '4th March',
    spouse: 'P. Radha Rani Patro',
    address: 'Devilaxmi Jewellers, Binayak Bazar, Aska Odisha-761110',
    mobile: '9437324653',
    email: 'psudhakarpatro97@gmail.com',
  },
  {
    role: 'FIRST V.P.',
    name: 'Lion P. Pradip Kumar Patra',
    memberId: '544808',
    dob: '22nd June',
    dom: '28th June',
    spouse: 'Smt. Sasmita Patro',
    address: 'Raj Laxmi Jewel House, M G Road Aska, Odisha 761110',
    mobile: '9040317416',
    email: 'pradeeprlgold@gmail.com',
  },
  {
    role: 'SECRETARY',
    name: 'Lion Priyabrata Mishra',
    memberId: '6193897',
    dob: '7th June',
    dom: '24th February',
    spouse: 'Smt. Mamata Misra',
    address: 'C/O-Debabhumi Medial Store, Banibihar, Aska, Odisha 761110',
    mobile: '9437262716',
    email: 'pbmishra15@gmail.com',
  },
  {
    role: 'TREASURER',
    name: 'Lion P. Tripati Patro',
    memberId: '3798581',
    dob: '5th September',
    dom: '1st December',
    spouse: 'P. Sulachana Patro',
    address: 'Sana Sumarigali, Near MG Road, Aska, Odisha-761110',
    mobile: '9861361083',
    email: 'tripatiaska@gmail.com',
  },
];

// Official Members Roster for Lions Club of Aska (29 Members from PDF)
export const ASKA_MEMBERS: Member[] = [
  { id: 'aska-mem-1', slNo: 1, clubId: 'lc-aska', slug: 'd-mohan-patro', name: 'LN. D Mohan Patro', designation: 'Member', memberId: '2703874', phone: '9437033782', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-2', slNo: 2, clubId: 'lc-aska', slug: 'k-kishore-kumar-senapati', name: 'LN. K Kishore Kumar Senapati', designation: 'Member', memberId: '2841512', phone: '9437263261', profession: 'Professional', joinedDate: '1982', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-3', slNo: 3, clubId: 'lc-aska', slug: 'donky-amarnath-patra', name: 'LN. Donky Amarnath Patra', designation: 'Member', memberId: '3323697', phone: '9438605010', profession: 'Business', joinedDate: '1985', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-4', slNo: 4, clubId: 'lc-aska', slug: 'mr-s-badri-narayana-prusty', name: 'LN. Mr. S Badri Narayana Prusty', designation: 'Member', memberId: '3798582', phone: '8895495539', profession: 'Business', joinedDate: '1988', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-5', slNo: 5, clubId: 'lc-aska', slug: 'mr-b-venkatraman-murty', name: 'LN. Mr. B. Venkatraman Murty', designation: 'Member', memberId: '4705684', phone: '9437263242', profession: 'Professional', joinedDate: '1990', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-6', slNo: 6, clubId: 'lc-aska', slug: 'k-raj-kishor-patro', name: 'LN. K Raj Kishor Patro', designation: 'Member', memberId: '4705685', phone: '9861158455', profession: 'Business', joinedDate: '1990', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-7', slNo: 7, clubId: 'lc-aska', slug: 'mr-a-laxmi-narayan-gupta', name: 'LN. Mr A. Laxmi Narayan Gupta', designation: 'Member', memberId: '539425', phone: '6822273071', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-8', slNo: 8, clubId: 'lc-aska', slug: 'mr-p-bhimsen-patra', name: 'LN. Mr P Bhimsen Patra', designation: 'Member', memberId: '5413318', phone: '9439176738', profession: 'Business', joinedDate: '1992', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-9', slNo: 9, clubId: 'lc-aska', slug: 'panchu-dev-patro', name: 'LN. Panchu Dev Patro', designation: 'Member', memberId: '544801', phone: '6822273205', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-10', slNo: 10, clubId: 'lc-aska', slug: 't-santosh-kumar-patro', name: 'LN. T Santosh Kumar Patro', designation: 'Member', memberId: '544802', phone: '9437381626', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-11', slNo: 11, clubId: 'lc-aska', slug: 'p-tirupati-patro', name: 'LN. P Tirupati Patro', designation: 'Member', memberId: '544803', phone: '8895515222', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-12', slNo: 12, clubId: 'lc-aska', slug: 'e-arun-kumar-patro', name: 'LN. E Arun Kumar Patro', designation: 'Member', memberId: '544806', phone: '8249253365', profession: 'Professional', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-13', slNo: 13, clubId: 'lc-aska', slug: 's-s-prusty', name: 'LN. S S Prusty', designation: 'Member', memberId: '544810', phone: '9438352120', profession: 'Business', joinedDate: '1981', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-14', slNo: 14, clubId: 'lc-aska', slug: 'k-santosh-kumar-senapaty', name: 'LN. K Santosh Kumar Senapaty', designation: 'Member', memberId: '550177', phone: '9437073360', profession: 'Professional', joinedDate: '1982', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-15', slNo: 15, clubId: 'lc-aska', slug: 'satya-narayan-swain', name: 'LN. Satya Narayan Swain', designation: 'Member', memberId: '6193886', phone: '9776121009', profession: 'Service', joinedDate: '1995', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-16', slNo: 16, clubId: 'lc-aska', slug: 'bineta-swain', name: 'LN. Bineta Swain', designation: 'Member', memberId: '6193903', phone: '7978873633', profession: 'Community Service', joinedDate: '1995', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-17', slNo: 17, clubId: 'lc-aska', slug: 'mr-p-nilamadhab-patra', name: 'LN. Mr. P. NILAMADHAB PATRA', designation: 'Member', memberId: '26947655', phone: '8456945333', profession: 'Business', joinedDate: '2005', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-18', slNo: 18, clubId: 'lc-aska', slug: 'a-nilanchala-patra', name: 'LN. A. Nilanchala Patra', designation: 'Member', memberId: '27111332', phone: '9438045415', profession: 'Business', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-19', slNo: 19, clubId: 'lc-aska', slug: 'panchanan-nayak', name: 'LN. Panchanan Nayak', designation: 'Member', memberId: '27111679', phone: '9861374250', profession: 'Agriculture', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-20', slNo: 20, clubId: 'lc-aska', slug: 'basanta-kumar-sadangi', name: 'LN. Basanta Kumar Sadangi', designation: 'Member', memberId: '27111681', phone: '8895159666', profession: 'Business', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-21', slNo: 21, clubId: 'lc-aska', slug: 'biswajit-acharaya', name: 'LN. Biswajit Acharaya', designation: 'Member', memberId: '27111685', phone: '9439328665', profession: 'Professional', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-22', slNo: 22, clubId: 'lc-aska', slug: 'biswajit-ray', name: 'LN. Biswajit Ray', designation: 'Member', memberId: '27111688', phone: '9437101563', profession: 'Business', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-23', slNo: 23, clubId: 'lc-aska', slug: 'k-nisthapriya-subudhi', name: 'LN. K. Nisthapriya Subudhi', designation: 'Member', memberId: '27111691', phone: '8455846789', profession: 'Education', joinedDate: '2006', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-24', slNo: 24, clubId: 'lc-aska', slug: 'mr-ch-surendranath-subudhi', name: 'LN. Mr CH SURENDRANATH SUBUDHI', designation: 'Member', memberId: '27197803', phone: '9437325771', profession: 'Business', joinedDate: '2007', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-25', slNo: 25, clubId: 'lc-aska', slug: 'mr-pramod-kumar-jena', name: 'LN. Mr. Pramod Kumar Jena', designation: 'Member', memberId: '27212971', phone: '6370455105', profession: 'Service', joinedDate: '2008', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-26', slNo: 26, clubId: 'lc-aska', slug: 'mr-ch-santosh-kumar-patro', name: 'LN. Mr Ch Santosh Kumar Patro', designation: 'Member', memberId: '27377251', phone: '9861448966', profession: 'Business', joinedDate: '2010', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-27', slNo: 27, clubId: 'lc-aska', slug: 'mr-k-tapan-kumar-patro', name: 'LN. Mr K Tapan Kumar Patro', designation: 'Member', memberId: '27377247', phone: '8658733585', profession: 'Business', joinedDate: '2010', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-28', slNo: 28, clubId: 'lc-aska', slug: 'mr-somanath-nayak', name: 'LN. Mr Somanath Nayak', designation: 'Member', memberId: '27387143', phone: '9674802440', profession: 'Business', joinedDate: '2010', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
  { id: 'aska-mem-29', slNo: 29, clubId: 'lc-aska', slug: 'mr-k-raj-kumar-patra', name: 'LN. Mr K. Raj Kumar Patra', designation: 'Member', memberId: '27387152', phone: '8847824600', profession: 'Business', joinedDate: '2010', memberType: 'Active Member', photoUrl: '', about: 'Dedicated Lion member of Lions Club of Aska.' },
];

export const INITIAL_MEMBERS: Member[] = [
  ...ASKA_MEMBERS,
  ...BERHAMPUR_GOLD_MEMBERS,
  ...BERHAMPUR_SILK_MEMBERS,
  ...BHUBANESWAR_BANKERS_MEMBERS,
  ...BHUBANESWAR_CITY_MEMBERS,
  ...BHUBANESWAR_GEETEJ_MEMBERS,
  ...BHUBANESWAR_GEMINI_MEMBERS,
  ...BHUBANESWAR_GREEN_MEMBERS,
  ...BHUBANESWAR_JAJATI_MEMBERS,
  ...BHUBANESWAR_LEGENDS_MEMBERS,
  ...BHUBANESWAR_LILY_MEMBERS,
  ...BHUBANESWAR_LINGARAJ_MEMBERS,
  ...BHUBANESWAR_LOTUS_MEMBERS,
  ...BHUBANESWAR_MAGNUM_MEMBERS,
  ...BHUBANESWAR_NAYAPALLI_MEMBERS,
  ...BHUBANESWAR_NETAJI_MEMBERS,
  ...BHUBANESWAR_NEW_HORIZON_MEMBERS,
  ...BHUBANESWAR_ORISSA_MEMBERS,
  ...BHUBANESWAR_PREMIUM_MEMBERS,
  ...BHUBANESWAR_PRIDE_MEMBERS,
  ...BHUBANESWAR_PROGRESSIVE_MEMBERS,
  ...BHUBANESWAR_RAINBOW_MEMBERS,
  ...BHUBANESWAR_ANGELS_MEMBERS,
  ...BHUBANESWAR_INFINITY_MEMBERS,
  ...BHUBANESWAR_JURY_MEMBERS,
  ...BHUBANESWAR_LAVENDER_MEMBERS,
  ...BHUBANESWAR_ROYAL_PRIDE_MEMBERS,
  ...BHUBANESWAR_SG_MEMBERS,
  ...BHUBANESWAR_SMILE_MEMBERS,
  ...BHUBANESWAR_SURYAKHETRA_MEMBERS,
  ...BHUBANESWAR_TEMPLECITY_MEMBERS,
  ...BHUBANESWAR_VIGNAN_MEMBERS,
  ...BHUBANESWAR_XAVIERIAN_MEMBERS,
  ...BHUBANESWAR_YOUTH_MEMBERS,
  ...BRAHMAPUR_MEMBERS,
  ...BRAHMAPUR_DIAMOND_MEMBERS,
  ...BRAHMAPUR_GALAXY_MEMBERS,
  ...BRAHMAPUR_TECHNO_MEMBERS,
  ...DAMANJODI_MEMBERS,
  ...GUNUPUR_BANSADHARA_MEMBERS,
  ...GUNUPUR_KALINGA_MEMBERS,
  ...JEYPORE_CRYSTAL_MEMBERS,
  ...JEYPORE_MEMBERS,
  ...KABISURYANAGAR_MEMBERS,
  ...KORAPUT_MEMBERS,
  ...LEO_BHUBANESWAR_CITY_MEMBERS,
  ...LEO_BHUBANESWAR_VIBRANTZ_MEMBERS,
  ...MUNIGUDA_MEMBERS,
  ...NABARANGPUR_ELITE_MEMBERS,
  ...NAWARANGPUR_MEMBERS,
  ...PURI_MEMBERS,
  ...RAYAGADA_APARAJITA_MEMBERS,
  ...RAYAGADA_MEMBERS,
  ...RAYAGADA_NAGABALI_MEMBERS,
  ...SEMILIGUDA_MEMBERS,
  ...SURADA_MEMBERS
];

// Official Club Directory (Lions Club of Aska, Lions Club of Berhampur Gold, Lions Club of Berhampur Silk, Lions Club of Bhubaneswar Bankers, Lions Club of Bhubaneswar City, Lions Club of Bhubaneswar Geetej, Lions Club of Bhubaneswar Gemini)
export const ASKA_CLUB: Club = {
  id: 'lc-aska',
  slug: 'lions-club-of-aska',
  name: 'Lions Club of Aska',
  districtId: 'district-322c4',
  districtName: 'Lions Clubs District 322C4',
  cityId: 'aska',
  cityName: 'Aska',
  clubId: '40568',
  region: 'III',
  zone: 'II',
  memberCount: 29,
  inaugurationDate: '13.09.1981',
  charterDate: '30.11.1981',
  sponsoredBy: 'Berhampur, Ganjam',
  mjfCount: 1,
  pmjfCount: 1,
  meetingSchedule: '1st & 3rd Sunday at 6:30 PM',
  meetingTime: '6:30 PM',
  venue: 'Lions Bhavan, Near Bus Stand Road, Aska, Ganjam, Odisha 761110',
  address: 'Aska, Ganjam District, Odisha - 761110',
  email: 'psudhakarpatro97@gmail.com',
  phone: '+91 9437324653',
  website: 'https://lionsclubaska.org',
  description: 'Chartered on 30.11.1981 under the sponsorship of Berhampur, Ganjam, Lions Club of Aska (Club No. 40568, Region III, Zone II) is an active humanitarian pillar in Ganjam district.',
  about: 'Lions Club of Aska (Club No. 40568) is a chartered club in Lions Clubs International District 322C4, Region III, Zone II. Inaugurated on 13.09.1981 and chartered on 30.11.1981, sponsored by Lions Club of Berhampur, Ganjam. Boasting 29 dedicated members including 1 MJF and 1 PMJF, the club leads exemplary humanitarian service across healthcare, vision screenings, hunger relief, and youth support in Aska and surrounding rural regions.',
  motto: 'We Serve',
  coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  leaders: ASKA_CLUB_OFFICERS,
  members: ASKA_MEMBERS
};

export const INITIAL_CLUBS: Club[] = [
  ASKA_CLUB,
  BERHAMPUR_GOLD_CLUB,
  BERHAMPUR_SILK_CLUB,
  BHUBANESWAR_BANKERS_CLUB,
  BHUBANESWAR_CITY_CLUB,
  BHUBANESWAR_GEETEJ_CLUB,
  BHUBANESWAR_GEMINI_CLUB,
  BHUBANESWAR_GREEN_CLUB,
  BHUBANESWAR_JAJATI_CLUB,
  BHUBANESWAR_LEGENDS_CLUB,
  BHUBANESWAR_LILY_CLUB,
  BHUBANESWAR_LINGARAJ_CLUB,
  BHUBANESWAR_LOTUS_CLUB,
  BHUBANESWAR_MAGNUM_CLUB,
  BHUBANESWAR_NAYAPALLI_CLUB,
  BHUBANESWAR_NETAJI_CLUB,
  BHUBANESWAR_NEW_HORIZON_CLUB,
  BHUBANESWAR_ORISSA_CLUB,
  BHUBANESWAR_PREMIUM_CLUB,
  BHUBANESWAR_PRIDE_CLUB,
  BHUBANESWAR_PROGRESSIVE_CLUB,
  BHUBANESWAR_RAINBOW_CLUB,
  BHUBANESWAR_ANGELS_CLUB,
  BHUBANESWAR_INFINITY_CLUB,
  BHUBANESWAR_JURY_CLUB,
  BHUBANESWAR_LAVENDER_CLUB,
  BHUBANESWAR_ROYAL_PRIDE_CLUB,
  BHUBANESWAR_SG_CLUB,
  BHUBANESWAR_SMILE_CLUB,
  BHUBANESWAR_SURYAKHETRA_CLUB,
  BHUBANESWAR_TEMPLECITY_CLUB,
  BHUBANESWAR_VIGNAN_CLUB,
  BHUBANESWAR_XAVIERIAN_CLUB,
  BHUBANESWAR_YOUTH_CLUB,
  BRAHMAPUR_CLUB,
  BRAHMAPUR_DIAMOND_CLUB,
  BRAHMAPUR_GALAXY_CLUB,
  BRAHMAPUR_TECHNO_CLUB,
  DAMANJODI_CLUB,
  GUNUPUR_BANSADHARA_CLUB,
  GUNUPUR_KALINGA_CLUB,
  JEYPORE_CRYSTAL_CLUB,
  JEYPORE_CLUB,
  KABISURYANAGAR_CLUB,
  KORAPUT_CLUB,
  LEO_BHUBANESWAR_CITY_CLUB,
  LEO_BHUBANESWAR_VIBRANTZ_CLUB,
  MUNIGUDA_CLUB,
  NABARANGPUR_ELITE_CLUB,
  NAWARANGPUR_CLUB,
  PURI_CLUB,
  RAYAGADA_APARAJITA_CLUB,
  RAYAGADA_CLUB,
  RAYAGADA_NAGABALI_CLUB,
  SEMILIGUDA_CLUB,
  SURADA_CLUB
];

// Official Welfare & Service Activities (populated dynamically from Firestore)
export const INITIAL_WELFARE_PROJECTS: WelfareProject[] = [];

// District Leaders - 100% Authentic District 322C4 Cabinet Leadership
export const INITIAL_DISTRICT_LEADERS: DistrictLeader[] = [
  {
    id: 'dg-aswini',
    name: 'Lion Aswini Kumar Das, MJF',
    designation: 'District Governor',
    tier: 'executive',
    photoUrl: '/images/leaders/aswini-kumar-dash.jpg',
    clubName: 'Rayagada',
    bio: 'District Governor of Lions District 322C4 for 2026–2027. Leading under the inspiring theme "Leadership • Service • A Brighter Tomorrow", dedicated to transforming lives through compassionate service, youth empowerment, and Lions Clubs International Foundation (LCIF) initiatives.',
    email: 'aswini_dash@yahoo.com',
    phone: '+91 9437094464',
    order: 1,
  },
  {
    id: 'ipdg-hemant',
    name: 'Lion Dr. Hemant Ku. Khuntia, PMJF',
    designation: 'Immediate Past District Governor',
    tier: 'executive',
    photoUrl: '/images/leaders/hemant-kumar-khuntia.jpg',
    clubName: 'Bhubaneswar City',
    bio: 'Immediate Past District Governor providing institutional guidance and leadership across all Multiple District 322 and District 322C4 service operations.',
    email: 'khuntia_hk@yahoo.co.in',
    phone: '+91 9861476387',
    order: 2,
  },
  {
    id: 'fvdg-lalitendu',
    name: 'Lion Lalitendu Satapathy, MJF',
    designation: 'First Vice District Governor',
    tier: 'executive',
    photoUrl: '/images/leaders/lalitendu-satapathy.jpg',
    clubName: 'BBSR Youth',
    bio: 'First Vice District Governor overseeing district membership growth, club health, leadership training programs, and Global Action Team alignment.',
    email: 'lalit_pbp@yahoo.com',
    phone: '+91 8249625292',
    order: 3,
  },
  {
    id: 'svdg-sangita',
    name: 'Lion Dr. Sangita Babu, MJF',
    designation: 'Second Vice District Governor',
    tier: 'executive',
    photoUrl: '/images/leaders/sangita-babu.jpg',
    clubName: 'Berhampur Diamond',
    bio: 'Second Vice District Governor spearheading community healthcare missions, women leadership, humanitarian service activities, and youth Leo initiatives.',
    email: 'sangitababul@gmail.com',
    phone: '+91 9437115038',
    order: 4,
  },
  {
    id: 'cs-jayaram',
    name: 'Lion Tankala Jayaram',
    designation: 'Cabinet Secretary',
    tier: 'cabinet',
    photoUrl: '/images/emblem.png',
    clubName: 'Rayagada',
    bio: 'Chief of Cabinet Secretariat, managing official district correspondence, executive proceedings, and liaison with Lions Clubs International.',
    email: 'jairamhill@rediffmail.com',
    phone: '+91 9437338882',
    order: 5,
  },
  {
    id: 'ct-bhaskar',
    name: 'Lion V Bhaskar Rao',
    designation: 'Cabinet Treasurer',
    tier: 'cabinet',
    photoUrl: '/images/emblem.png',
    clubName: 'Lions Club Rayagada',
    bio: 'Financial stewardship, budget compliance, and fiscal management of District 322C4 Treasury.',
    email: 'bhaskar.voona@gmail.com',
    phone: '+91 8895750920',
    order: 6,
  },
  {
    id: 'pro-sudhamaya',
    name: 'Lion Er. Sudhamaya Bajapayi, M.J.F.',
    designation: 'District Public Relation Officer (P.R.O.)',
    tier: 'cabinet',
    photoUrl: '/images/emblem.png',
    clubName: 'Bhubaneswar Pride',
    bio: 'District Public Relation Officer leading public relations, media publications, digital outreach, and brand integrity for District 322C4.',
    email: 'sudhamayabajapayi@gmail.com',
    phone: '+91 9437581773',
    order: 7,
  },
  {
    id: 'sec-bharati',
    name: 'Ln. Bharati Patnaik, MJF',
    designation: 'Bulletin Editor',
    tier: 'cabinet',
    photoUrl: '/images/emblem.png',
    clubName: 'Bhubaneswar Youth',
    bio: 'Editor-in-Chief of District 322C4 official bulletin publications and service report documentation.',
    email: 'bhartipatnaik1@gmail.com',
    phone: '+91 9439723352',
    order: 8,
  },
  {
    id: 'gat-sushreeta',
    name: 'Lion Sushreeta Dash',
    designation: 'District Coordinator, GLT',
    tier: 'committee',
    photoUrl: '/images/emblem.png',
    clubName: 'Rayagada',
    bio: 'Global Leadership Team Coordinator fostering leader development, mentoring, and skill enhancement workshops across clubs.',
    email: 'dash.sushreeta@gmail.com',
    phone: '+91 9337649525',
    order: 9,
  },
  {
    id: 'gat-mamata',
    name: 'Lion Mamata Bajapayi, PMJF',
    designation: 'District Coordinator, GMT',
    tier: 'committee',
    photoUrl: '/images/emblem.png',
    clubName: 'Bhubaneswar Pride',
    bio: 'Global Membership Team Coordinator driving new club chartering, member retention, and district extension programs.',
    email: 'mamatabajpayi2013@gmail.com',
    phone: '+91 9937407614',
    order: 10,
  },
  {
    id: 'gat-anil',
    name: 'Lion Anil Kumar Dash',
    designation: 'District Coordinator, GST',
    tier: 'committee',
    photoUrl: '/images/emblem.png',
    clubName: 'Puri',
    bio: 'Global Service Team Coordinator supervising major hunger relief, vision care, diabetes, and environmental projects.',
    email: 'lionanildash@gmail.com',
    phone: '+91 9861900001',
    order: 11,
  },
  {
    id: 'gat-susim',
    name: 'Lion Susim Ch. Patra, MJF',
    designation: 'District Coordinator, (GET)',
    tier: 'committee',
    photoUrl: '/images/emblem.png',
    clubName: 'Bhubaneswar Netaji',
    bio: 'Global Extension Team Coordinator spearheading new Lions and Leo club establishment across unexplored territories.',
    email: 'susim.patra@gmail.com',
    phone: '+91 9937298401',
    order: 12,
  },
  {
    id: 'gat-khalid',
    name: 'Lion Khalid Parvez Khan, MJF',
    designation: 'District Coordinator, LCIF',
    tier: 'committee',
    photoUrl: '/images/emblem.png',
    clubName: 'BBSR Vignan',
    bio: 'Lions Clubs International Foundation District Coordinator mobilizing global grants and humanitarian aid contributions.',
    email: 'kp786khan@gmail.com',
    phone: '+91 9937080447',
    order: 13,
  },
];

// News Items
export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    slug: 'district-governor-inaugurates-rayagada-eye-care-center',
    title: 'District Governor Inaugurates New Rayagada Vision Screening Center',
    date: '28 August 2026',
    category: 'District News',
    author: 'Cabinet Secretary',
    summary: 'District Governor Lion Aswini Kumar Dash inaugurated the modern ophthalmic diagnostic unit established under District 322C4 healthcare outreach.',
    content: 'In a grand ceremonial gathering attended by over 150 Lions dignitaries, the District Governor praised the relentless commitment of Southern Odisha Lions for establishing state-of-the-art vision equipment that will benefit thousands of underprivileged rural citizens.',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80',
    readTime: '3 min read',
  },
  {
    id: 'news-2',
    slug: 'district-322c4-wins-international-humanitarian-grant',
    title: 'District 322C4 Secures LCIF Major Grant for Clean Drinking Water Projects',
    date: '14 August 2026',
    category: 'Global Grants',
    author: 'LCIF Coordinator',
    summary: 'Lions Clubs International Foundation approved a major grant to establish 50 solar water filtration units across rural Odisha.',
    content: 'The grant will be deployed across tribal clusters in Rayagada, Koraput, and Kandhamal, bringing potable fluoride-free water to more than 40,000 residents.',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
    readTime: '4 min read',
  },
  {
    id: 'news-3',
    slug: 'youth-leo-leadership-camp-2026',
    title: 'Over 200 Young Leos Gather in Bhubaneswar for Annual Leadership Conclave',
    date: '02 August 2026',
    category: 'Youth & Leos',
    author: 'Youth Chairperson',
    summary: 'A three-day workshop on public speaking, digital citizenship, and disaster volunteerism concluded successfully.',
    content: 'Youth leaders shared innovative models for campus waste management and blood donor recruitment mobile apps.',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    readTime: '2 min read',
  },
];

// Events
export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    slug: 'district-cabinet-meeting-q3',
    title: '3rd District Cabinet Meeting & Service Conclave',
    date: '15 September 2026',
    time: '10:00 AM - 05:00 PM',
    venue: 'Lions Auditorium, Saheed Nagar',
    location: 'Bhubaneswar, Odisha',
    organizer: 'District Cabinet 322C4',
    status: 'upcoming',
    summary: 'Quarterly review of all 55 clubs, membership recognition, and launch of the Winter Blanket Drive.',
    description: 'All Club Presidents, Secretaries, and Treasurers are requested to attend. The conclave will showcase milestone achievements, distribute Melvin Jones Fellow pins, and formulate the Q4 humanitarian roadmap.',
    bannerImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    schedule: [
      { time: '09:30 AM', activity: 'Registration & Fellowship Breakfast' },
      { time: '10:30 AM', activity: 'Call to Order & National Anthem' },
      { time: '11:15 AM', activity: 'Address by District Governor' },
      { time: '01:00 PM', activity: 'Fellowship Lunch' },
      { time: '02:15 PM', activity: 'Club Excellence Awards Presentation' },
      { time: '04:30 PM', activity: 'Vote of Thanks by Cabinet Secretary' },
    ],
    speakers: [
      { name: 'Lion Aswini Kumar Dash', title: 'District Governor' },
      { name: 'Dr. Sukanta Mohanty', title: '1st VDG' },
    ],
    registrationOpen: true,
  },
  {
    id: 'event-2',
    slug: 'state-level-diabetic-screening-day',
    title: 'State-wide Mega Diabetes Awareness & Screening Drive',
    date: '14 November 2026',
    time: '08:00 AM - 02:00 PM',
    venue: 'Simultaneous across all 55 Club Centers',
    location: 'All Districts across Odisha',
    organizer: 'District Health Committee',
    status: 'upcoming',
    summary: 'Targeting 25,000 free blood glucose tests in a single day on World Diabetes Day.',
    description: 'Join hands across every club in District 322C4 to provide free testing, dietary counseling, and juvenile insulin kits.',
    bannerImage: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80',
    schedule: [
      { time: '08:00 AM', activity: 'Fasting Glucose Testing' },
      { time: '11:00 AM', activity: 'Dietitian Lecture on Nutrition' },
      { time: '12:30 PM', activity: 'Free Glucometer Distribution to Seniors' },
    ],
    registrationOpen: true,
  },
  {
    id: 'event-3',
    slug: 'world-environment-mega-plantation',
    title: 'World Environment Day Mega Afforestation',
    date: '05 June 2026',
    time: '07:00 AM - 12:00 PM',
    venue: 'District Forest Reserves & School Campuses',
    location: 'Rayagada & Cuttack',
    organizer: 'Lions Club of Rayagada',
    status: 'past',
    summary: 'Successfully planted over 5,000 indigenous trees with 100% community participation.',
    description: 'A historic green drive with widespread participation of school children, Leos, and civil dignitaries.',
    bannerImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    schedule: [
      { time: '07:00 AM', activity: 'Assembly & Green Oath' },
      { time: '08:00 AM', activity: 'Simultaneous Planting across 12 zones' },
    ],
    registrationOpen: false,
  },
];

// Reports & Documents
export const INITIAL_REPORTS: ReportDocument[] = [
  {
    id: 'rep-1',
    title: 'District 322C4 Annual Impact Report 2025-26',
    year: '2025-26',
    type: 'Annual Report',
    fileSize: '4.8 MB',
    downloadUrl: '#download-annual-report-2025-26',
    releaseDate: '15 July 2026',
    description: 'Comprehensive audited documentation of 450+ service projects, financials, LCIF grant utilization, and club rankings.',
  },
  {
    id: 'rep-2',
    title: 'Audited Financial Statements & Balance Sheet 2025-26',
    year: '2025-26',
    type: 'Financial Audit',
    fileSize: '2.1 MB',
    downloadUrl: '#download-financial-audit-2025-26',
    releaseDate: '30 June 2026',
    description: 'Full statutory financial audit report signed by Chartered Accountants with zero non-conformities.',
  },
  {
    id: 'rep-3',
    title: 'Official District Leadership & Club Directory 2026-27',
    year: '2026-27',
    type: 'District Directory',
    fileSize: '6.2 MB',
    downloadUrl: '#download-directory-2026-27',
    releaseDate: '01 July 2026',
    description: 'Official roster of District Governor team, Cabinet officers, 55 Club Presidents, Secretaries, and meeting venues.',
  },
  {
    id: 'rep-4',
    title: 'SightFirst & Medical Outreach Impact Evaluation',
    year: '2025-26',
    type: 'Service Audit',
    fileSize: '3.4 MB',
    downloadUrl: '#download-medical-audit',
    releaseDate: '20 May 2026',
    description: 'Third-party clinical impact assessment of 4,200 free cataract surgeries and rural mobile medical camps.',
  },
];
