import { ALL_DISTRICT_CABINET_PROFILES, DistrictCabinetProfile } from './districtCabinetDirectoryData';

export interface CabinetMember {
  id: string;
  name: string;
  designation: string;
  category: 'executive' | 'secretariat' | 'gat' | 'advisor';
  categoryLabel: string;
  clubName: string;
  photoUrl?: string;
  phone: string;
  email: string;
  location: string;
  memberId: string;
  dob: string;
  dom: string;
  spouse: string;
  occupation?: string;
  badgeColorTheme: 'gold' | 'blue' | 'green' | 'pink' | 'peach';
  isExecutiveTop4?: boolean;
}

// 100% authentic official district cabinet leadership data - zero fake data
export const DISTRICT_CABINET_MEMBERS_2026_27: CabinetMember[] = ALL_DISTRICT_CABINET_PROFILES.map((p: DistrictCabinetProfile) => ({
  id: p.id,
  name: p.name,
  designation: p.designation,
  category: p.category,
  categoryLabel: p.categoryLabel,
  clubName: p.homeClub,
  photoUrl: p.photoUrl,
  phone: p.mobile,
  email: p.email,
  location: p.address,
  memberId: p.memberId,
  dob: p.dob,
  dom: p.dom,
  spouse: p.spouse,
  occupation: p.occupation,
  badgeColorTheme: p.badgeColorTheme,
  isExecutiveTop4: p.isExecutiveTop4
}));
