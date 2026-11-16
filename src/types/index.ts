export interface District {
  id: string;
  name: string;
  code: string;
  tagline: string;
  description: string;
  establishedYear: number;
  totalClubs: number;
  totalMembers: number;
  totalProjects: number;
  peopleServed: number;
  headquarters: string;
}

export interface AreaLocation {
  id: string;
  name: string;
  districtId: string;
  districtName: string;
  clubCount: number;
  description?: string;
  coordinates?: { lat: number; lng: number };
}

export interface ClubFocusArea {
  title: string;
  description: string;
  icon: string;
}

export interface ClubOfficer {
  role: 'PRESIDENT' | 'FIRST V.P.' | 'SECRETARY' | 'TREASURER' | string;
  name: string;
  memberId: string;
  dob?: string;
  dom?: string;
  spouse?: string;
  address: string;
  mobile: string;
  email: string;
  photoUrl?: string;
}

export interface Member {
  id: string;
  clubId?: string;
  slug: string;
  name: string;
  designation: string; // e.g. "President", "Secretary", "Active Member"
  memberId: string;
  slNo?: number;
  dob?: string;
  dom?: string;
  spouse?: string;
  dateOfBirth?: string;
  profession: string;
  email?: string;
  phone?: string;
  address?: string;
  joinedDate: string;
  memberType: 'Active Member' | 'Committee Member' | 'Past Leader' | 'Honorary Member' | 'Life Member' | string;
  sponsor?: string;
  photoUrl: string;
  about: string;
  isLeader?: boolean;
  isExecutive?: boolean;
  order?: number;
  leadershipOrder?: number;
  serviceActivities?: {
    title: string;
    date: string;
    location: string;
    role?: string;
  }[];
  awards?: {
    title: string;
    year: string;
    awardedBy: string;
  }[];
  gallery?: string[];
  publicContactAllowed?: boolean;
}

export interface Club {
  id: string;
  slug: string;
  name: string;
  districtId?: string;
  districtName?: string;
  cityId: string;
  cityName: string;
  charterDate: string;
  inaugurationDate?: string;
  region?: string;
  zone?: string;
  sponsoredBy?: string;
  mjfCount?: number;
  pmjfCount?: number;
  clubId: string;
  memberCount: number;
  meetingSchedule: string;
  meetingTime?: string;
  venue: string;
  address?: string;
  email: string;
  phone: string;
  website?: string;
  description?: string;
  about?: string;
  coverImage?: string;
  logoImage?: string;
  vision?: string;
  mission?: string;
  motto?: string;
  leaders?: ClubOfficer[];
  promises?: {
    title: string;
    description: string;
  }[];
  goals2026_27?: {
    metric: string;
    label: string;
  }[];
  focusAreas?: string[];
  members?: Member[];
  gallery?: string[];
}

export interface DistrictLeader {
  id: string;
  name: string;
  designation: string;
  tier: 'executive' | 'cabinet' | 'region' | 'zone' | 'committee';
  photoUrl: string;
  clubName: string;
  bio: string;
  email?: string;
  phone?: string;
  order: number;
}

export interface ActivityPhotoEntry {
  url: string;
  heading?: string;
  subheading?: string;
}

export interface WelfareProject {
  id: string;
  slug: string;
  title: string;
  category: 'Health' | 'Education' | 'Environment' | 'Community' | 'Youth' | 'Humanitarian' | string;
  organizerType?: 'club' | 'governor';
  clubId?: string;
  clubName: string;
  date: string;
  location: string;
  beneficiariesCount: string;
  volunteersCount?: string;
  summary: string;
  description?: string;
  detailedDescription?: string;
  heroImage?: string;
  imageUrl?: string;
  galleryImages?: string[];
  photoItems?: ActivityPhotoEntry[];
  gallery?: string[];
  highlights?: string[];
  impactHighlights?: { label: string; value: string }[];
  isFeatured?: boolean;
  isPublished?: boolean;
}

export type NoticeTagTone = 'amber' | 'blue' | 'emerald' | 'rose' | 'purple' | 'slate';

export interface DistrictNotice {
  id: string;
  title: string;
  tag: string;
  tagTone: NoticeTagTone;
  content: string;
  message: string;
  date: string;
  eventDate?: string;
  location?: string;
  importantNote?: string;
  attachmentUrl?: string;
  issuedBy?: string;
  isPinned?: boolean;
  isPublished?: boolean;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  author: string;
  summary: string;
  content: string;
  imageUrl: string;
  readTime: string;
}
export type NewsArticle = NewsItem;

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  time: string;
  venue: string;
  location?: string;
  organizer?: string;
  status: 'upcoming' | 'ongoing' | 'past' | string;
  category?: string;
  summary?: string;
  description: string;
  bannerImage?: string;
  schedule?: { time: string; activity: string }[];
  speakers?: { name: string; title: string }[];
  registrationOpen?: boolean;
}
export type DistrictEvent = EventItem;

export interface ReportDocument {
  id: string;
  title: string;
  year?: string;
  type?: string;
  category?: string;
  publishedDate?: string;
  fileSize: string;
  downloadUrl?: string;
  releaseDate?: string;
  description: string;
}
export type DistrictReport = ReportDocument;
