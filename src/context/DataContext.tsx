import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import {
  District,
  AreaLocation,
  Club,
  Member,
  DistrictLeader,
  WelfareProject,
  NewsItem,
  EventItem,
  ReportDocument,
  DistrictNotice,
  NoticeTagTone,
} from '../types';
import {
  INITIAL_DISTRICT,
  INITIAL_AREAS,
  INITIAL_CLUBS,
  INITIAL_MEMBERS,
  INITIAL_DISTRICT_LEADERS,
  INITIAL_WELFARE_PROJECTS,
  INITIAL_NEWS,
  INITIAL_EVENTS,
  INITIAL_REPORTS,
} from '../data/initialData';
import {
  db,
  auth,
  OperationType,
  handleFirestoreError,
  toValidId,
  toValidSlug,
  clampString,
} from '../firebase';
import { useFirebase } from './FirebaseContext';

export interface AdminUserRecord {
  uid: string;
  email: string;
  role: 'admin';
  addedBy: string;
  createdAt?: Timestamp | null;
}

export interface FirestoreSnapshotCollections {
  districtSettings: District | null;
  clubs: Club[];
  members: Member[];
  welfareProjects: WelfareProject[];
  notices: DistrictNotice[];
  news: NewsItem[];
  events: EventItem[];
  admins: AdminUserRecord[];
}

interface DataContextType {
  district: District;
  areas: AreaLocation[];
  clubs: Club[];
  members: Member[];
  districtLeaders: DistrictLeader[];
  welfareProjects: WelfareProject[];
  notices: DistrictNotice[];
  news: NewsItem[];
  events: EventItem[];
  reports: ReportDocument[];
  firestoreData: FirestoreSnapshotCollections;
  firestoreLoading: boolean;

  // Firestore-backed CRUD methods
  updateDistrict: (data: Partial<District>) => Promise<void>;

  addArea: (area: Omit<AreaLocation, 'id'>) => void;
  updateArea: (id: string, data: Partial<AreaLocation>) => void;
  deleteArea: (id: string) => void;

  addClub: (club: Omit<Club, 'id'>) => Promise<void>;
  updateClub: (id: string, data: Partial<Club>) => Promise<void>;
  deleteClub: (id: string) => Promise<void>;
  getClubPrivateContact: (clubDocId: string) => Promise<{ email: string; phone: string; address: string } | null>;

  addMember: (member: Omit<Member, 'id'>) => Promise<void>;
  updateMember: (id: string, data: Partial<Member>) => Promise<void>;
  deleteMember: (id: string) => Promise<void>;
  getMemberPrivateContact: (memberDocId: string) => Promise<{ email: string; phone: string; address: string } | null>;

  addDistrictLeader: (leader: Omit<DistrictLeader, 'id'>) => void;
  updateDistrictLeader: (id: string, data: Partial<DistrictLeader>) => void;
  deleteDistrictLeader: (id: string) => void;

  addWelfareProject: (project: Omit<WelfareProject, 'id'>) => Promise<void>;
  updateWelfareProject: (id: string, data: Partial<WelfareProject>) => Promise<void>;
  deleteWelfareProject: (id: string) => Promise<void>;

  addNotice: (notice: Omit<DistrictNotice, 'id'>) => Promise<void>;
  updateNotice: (id: string, data: Partial<DistrictNotice>) => Promise<void>;
  deleteNotice: (id: string) => Promise<void>;

  addNews: (newsItem: Omit<NewsItem, 'id'>) => Promise<void>;
  updateNews: (id: string, data: Partial<NewsItem>) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;

  addEvent: (eventItem: Omit<EventItem, 'id'>) => Promise<void>;
  updateEvent: (id: string, data: Partial<EventItem>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;

  addReport: (report: Omit<ReportDocument, 'id'>) => void;
  updateReport: (id: string, data: Partial<ReportDocument>) => void;
  deleteReport: (id: string) => void;

  addAdminUser: (uid: string, email: string) => Promise<void>;
  deleteAdminUser: (uid: string) => Promise<void>;

  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

function requireAdminUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Administrator sign-in is required to modify Firestore data.');
  }
  return uid;
}

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authReady, isAdmin } = useFirebase();

  const [fsDistrict, setFsDistrict] = useState<District | null>(null);
  const [fsClubs, setFsClubs] = useState<Club[]>([]);
  const [fsMembers, setFsMembers] = useState<Member[]>([]);
  const [fsProjects, setFsProjects] = useState<WelfareProject[]>([]);
  const [fsNotices, setFsNotices] = useState<DistrictNotice[]>([]);
  const [fsNews, setFsNews] = useState<NewsItem[]>([]);
  const [fsEvents, setFsEvents] = useState<EventItem[]>([]);
  const [fsAdmins, setFsAdmins] = useState<AdminUserRecord[]>([]);
  const [firestoreLoading, setFirestoreLoading] = useState<boolean>(true);

  // Local-only static/auxiliary state
  const [customAreas, setCustomAreas] = useState<AreaLocation[]>(INITIAL_AREAS);
  const [districtLeaders, setDistrictLeaders] = useState<DistrictLeader[]>(() =>
    INITIAL_DISTRICT_LEADERS.map((leader) => ({
      ...leader,
      name: leader.name.replace(/^Lion\s+/i, ''),
    }))
  );
  const [reports, setReports] = useState<ReportDocument[]>(INITIAL_REPORTS);

  // Real-time Firestore listeners for public & admin-managed collections
  useEffect(() => {
    if (!authReady) return;
    setFirestoreLoading(true);

    const districtQ = isAdmin
      ? collection(db, 'district_settings')
      : query(collection(db, 'district_settings'), where('isPublished', '==', true));

    const clubsQ = isAdmin
      ? collection(db, 'clubs')
      : query(collection(db, 'clubs'), where('isPublished', '==', true));

    const membersQ = isAdmin
      ? collection(db, 'club_members')
      : query(collection(db, 'club_members'), where('isPublished', '==', true));

    const projectsQ = isAdmin
      ? collection(db, 'welfare_projects')
      : query(collection(db, 'welfare_projects'), where('isPublished', '==', true));

    const noticesQ = isAdmin
      ? collection(db, 'notices')
      : query(collection(db, 'notices'), where('isPublished', '==', true));

    const newsQ = isAdmin
      ? collection(db, 'news_items')
      : query(collection(db, 'news_items'), where('isPublished', '==', true));

    const eventsQ = isAdmin
      ? collection(db, 'district_events')
      : query(collection(db, 'district_events'), where('isPublished', '==', true));

    const unsubDistrict = onSnapshot(
      districtQ,
      (snap) => {
        const mainDoc = snap.docs.find((d) => d.id === 'main') || snap.docs[0];
        if (mainDoc) {
          const data = mainDoc.data();
          setFsDistrict({
            id: String(data.id || mainDoc.id),
            name: String(data.name || INITIAL_DISTRICT.name),
            code: String(data.code || INITIAL_DISTRICT.code),
            tagline: String(data.tagline || INITIAL_DISTRICT.tagline),
            description: String(data.description || INITIAL_DISTRICT.description),
            establishedYear: Number(data.establishedYear ?? INITIAL_DISTRICT.establishedYear),
            totalClubs: Number(data.totalClubs ?? INITIAL_DISTRICT.totalClubs),
            totalMembers: Number(data.totalMembers ?? INITIAL_DISTRICT.totalMembers),
            totalProjects: Number(data.totalProjects ?? INITIAL_DISTRICT.totalProjects),
            peopleServed: Number(data.peopleServed ?? INITIAL_DISTRICT.peopleServed),
            headquarters: String(data.headquarters || INITIAL_DISTRICT.headquarters),
          });
        } else {
          setFsDistrict(null);
        }
        setFirestoreLoading(false);
      },
      (error) => {
        setFirestoreLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'district_settings');
      }
    );

    const unsubClubs = onSnapshot(
      clubsQ,
      (snap) => {
        const items: Club[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: String(data.id || d.id),
            slug: String(data.slug || d.id),
            name: String(data.name || ''),
            districtId: INITIAL_DISTRICT.id,
            districtName: INITIAL_DISTRICT.name,
            cityId: String(data.cityId || 'bhubaneswar'),
            cityName: String(data.cityName || 'Bhubaneswar'),
            clubId: String(data.clubId || ''),
            region: data.region ? String(data.region) : '',
            zone: data.zone ? String(data.zone) : '',
            charterDate: String(data.charterDate || ''),
            inaugurationDate: data.inaugurationDate ? String(data.inaugurationDate) : '',
            sponsoredBy: data.sponsoredBy ? String(data.sponsoredBy) : '',
            mjfCount: typeof data.mjfCount === 'number' ? data.mjfCount : 0,
            pmjfCount: typeof data.pmjfCount === 'number' ? data.pmjfCount : 0,
            memberCount: Number(data.memberCount ?? 0),
            meetingSchedule: String(data.meetingSchedule || ''),
            venue: String(data.venue || ''),
            email: '',
            phone: '',
            address: '',
            website: data.website ? String(data.website) : '',
            description: data.description ? String(data.description) : '',
            about: data.about ? String(data.about) : '',
            motto: data.motto ? String(data.motto) : 'We Serve',
            coverImage: data.coverImage ? String(data.coverImage) : '',
            leaders: [],
            members: [],
          };
        });
        setFsClubs(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'clubs');
      }
    );

    const unsubMembers = onSnapshot(
      membersQ,
      (snap) => {
        const items: Member[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: String(data.id || d.id),
            clubId: String(data.clubId || ''),
            slNo: typeof data.slNo === 'number' ? data.slNo : undefined,
            slug: String(data.slug || d.id),
            name: String(data.name || ''),
            designation: String(data.designation || 'Member'),
            memberId: String(data.memberId || ''),
            profession: String(data.profession || ''),
            joinedDate: String(data.joinedDate || ''),
            memberType: String(data.memberType || 'Active Member'),
            photoUrl: String(data.photoUrl || ''),
            about: String(data.about || ''),
            isLeader: Boolean(data.isLeader),
            isExecutive: Boolean(data.isExecutive),
          };
        });
        setFsMembers(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'club_members');
      }
    );

    const unsubProjects = onSnapshot(
      projectsQ,
      (snap) => {
        const mapped = snap.docs.map((d) => {
          const data = d.data();
          const img = String(data.imageUrl || '');
          const galleryImages = Array.isArray(data.galleryImages)
            ? data.galleryImages.map(String).filter(Boolean)
            : img
            ? [img]
            : [];
          const photoHeadings = Array.isArray(data.photoHeadings) ? data.photoHeadings.map(String) : [];
          const photoSubheadings = Array.isArray(data.photoSubheadings) ? data.photoSubheadings.map(String) : [];
          const photoItems = galleryImages.map((url, idx) => ({
            url,
            heading: photoHeadings[idx] || '',
            subheading: photoSubheadings[idx] || '',
          }));
          const createdMillis = data.createdAt?.toMillis ? data.createdAt.toMillis() : 0;

          const item: WelfareProject & { _createdMillis: number } = {
            id: String(data.id || d.id),
            slug: String(data.slug || d.id),
            title: String(data.title || ''),
            category: String(data.category || 'Health'),
            organizerType: data.organizerType === 'governor' ? 'governor' : 'club',
            clubId: String(data.clubId || ''),
            clubName: String(data.clubName || ''),
            date: String(data.date || ''),
            location: String(data.location || ''),
            beneficiariesCount: String(data.beneficiariesCount || ''),
            summary: String(data.summary || ''),
            description: String(data.description || ''),
            imageUrl: img || galleryImages[0] || '',
            heroImage: img || galleryImages[0] || '',
            galleryImages,
            photoItems,
            isFeatured: Boolean(data.isFeatured),
            isPublished: data.isPublished !== false,
            _createdMillis: createdMillis,
          };
          return item;
        });
        mapped.sort((a, b) => b._createdMillis - a._createdMillis);
        setFsProjects(mapped.map(({ _createdMillis: _ignored, ...rest }) => rest));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'welfare_projects');
      }
    );

    const unsubNotices = onSnapshot(
      noticesQ,
      (snap) => {
        const validTones: NoticeTagTone[] = ['amber', 'blue', 'emerald', 'rose', 'purple', 'slate'];
        const mapped = snap.docs.map((d) => {
          const data = d.data();
          const toneRaw = String(data.tagTone || 'amber') as NoticeTagTone;
          const tagTone: NoticeTagTone = validTones.includes(toneRaw) ? toneRaw : 'amber';
          const createdMillis = data.createdAt?.toMillis ? data.createdAt.toMillis() : 0;
          const notice: DistrictNotice & { _createdMillis: number } = {
            id: String(data.id || d.id),
            title: String(data.title || ''),
            tag: String(data.tag || 'Announcement'),
            tagTone,
            content: String(data.content || ''),
            message: String(data.message || ''),
            date: String(data.date || ''),
            eventDate: data.eventDate ? String(data.eventDate) : '',
            location: data.location ? String(data.location) : '',
            importantNote: data.importantNote ? String(data.importantNote) : '',
            attachmentUrl: data.attachmentUrl ? String(data.attachmentUrl) : '',
            issuedBy: data.issuedBy ? String(data.issuedBy) : '',
            isPinned: Boolean(data.isPinned),
            isPublished: data.isPublished !== false,
            _createdMillis: createdMillis,
          };
          return notice;
        });
        mapped.sort((a, b) => {
          if (Boolean(b.isPinned) !== Boolean(a.isPinned)) {
            return b.isPinned ? 1 : -1;
          }
          return b._createdMillis - a._createdMillis;
        });
        setFsNotices(mapped.map(({ _createdMillis: _ignored, ...rest }) => rest));
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'notices');
      }
    );

    const unsubNews = onSnapshot(
      newsQ,
      (snap) => {
        const items: NewsItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: String(data.id || d.id),
            slug: String(data.slug || d.id),
            title: String(data.title || ''),
            date: String(data.date || ''),
            category: String(data.category || 'District News'),
            author: String(data.author || 'District Cabinet'),
            summary: String(data.summary || ''),
            content: String(data.content || ''),
            imageUrl: String(data.imageUrl || ''),
            readTime: String(data.readTime || '3 min read'),
          };
        });
        setFsNews(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'news_items');
      }
    );

    const unsubEvents = onSnapshot(
      eventsQ,
      (snap) => {
        const items: EventItem[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: String(data.id || d.id),
            slug: String(data.slug || d.id),
            title: String(data.title || ''),
            date: String(data.date || ''),
            time: String(data.time || ''),
            venue: String(data.venue || ''),
            location: data.location ? String(data.location) : '',
            organizer: data.organizer ? String(data.organizer) : '',
            status: String(data.status || 'upcoming'),
            summary: data.summary ? String(data.summary) : '',
            description: String(data.description || ''),
            bannerImage: String(data.bannerImage || ''),
            registrationOpen: Boolean(data.registrationOpen),
          };
        });
        setFsEvents(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'district_events');
      }
    );

    let unsubAdmins: (() => void) | undefined;
    if (isAdmin) {
      unsubAdmins = onSnapshot(
        collection(db, 'admins'),
        (snap) => {
          const list: AdminUserRecord[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              uid: String(data.uid || d.id),
              email: String(data.email || ''),
              role: 'admin',
              addedBy: String(data.addedBy || ''),
              createdAt: data.createdAt || null,
            };
          });
          setFsAdmins(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'admins');
        }
      );
    } else {
      setFsAdmins([]);
    }

    return () => {
      unsubDistrict();
      unsubClubs();
      unsubMembers();
      unsubProjects();
      unsubNotices();
      unsubNews();
      unsubEvents();
      if (unsubAdmins) unsubAdmins();
    };
  }, [authReady, isAdmin]);

  // Merge canonical defaults with live Firestore documents
  const members = useMemo<Member[]>(() => {
    const map = new Map<string, Member>();
    for (const m of INITIAL_MEMBERS) {
      map.set(m.id, m);
    }
    for (const m of fsMembers) {
      const prev = map.get(m.id);
      map.set(m.id, prev ? { ...prev, ...m } : m);
    }
    return Array.from(map.values());
  }, [fsMembers]);

  const clubs = useMemo<Club[]>(() => {
    const map = new Map<string, Club>();
    for (const c of INITIAL_CLUBS) {
      map.set(c.id, { ...c, members: [...(c.members || [])] });
    }
    for (const fc of fsClubs) {
      const existing = map.get(fc.id);
      if (existing) {
        map.set(fc.id, {
          ...existing,
          ...fc,
          leaders: existing.leaders && existing.leaders.length > 0 ? existing.leaders : fc.leaders,
          members: existing.members || [],
        });
      } else {
        map.set(fc.id, fc);
      }
    }

    // Attach Firestore members to their corresponding clubs
    const fsMembersByClub = new Map<string, Member[]>();
    for (const fm of fsMembers) {
      if (!fm.clubId) continue;
      const list = fsMembersByClub.get(fm.clubId) || [];
      list.push(fm);
      fsMembersByClub.set(fm.clubId, list);
    }

    return Array.from(map.values()).map((club) => {
      const extraMembers = fsMembersByClub.get(club.id) || [];
      if (extraMembers.length === 0) return club;
      const memberMap = new Map<string, Member>();
      for (const m of club.members || []) {
        memberMap.set(m.id, m);
      }
      for (const fm of extraMembers) {
        const prev = memberMap.get(fm.id);
        memberMap.set(fm.id, prev ? { ...prev, ...fm } : fm);
      }
      const mergedList = Array.from(memberMap.values());
      return {
        ...club,
        members: mergedList,
        memberCount: Math.max(club.memberCount || 0, mergedList.length),
      };
    });
  }, [fsClubs, fsMembers]);

  const areas = useMemo<AreaLocation[]>(() => {
    return customAreas.map((area) => ({
      ...area,
      clubCount: clubs.filter((c) => c.cityId === area.id).length,
    }));
  }, [customAreas, clubs]);

  const welfareProjects = useMemo<WelfareProject[]>(() => {
    const map = new Map<string, WelfareProject>();
    for (const p of fsProjects) {
      if (p.isPublished !== false) {
        map.set(p.id, p);
      }
    }
    for (const p of INITIAL_WELFARE_PROJECTS) {
      if (!map.has(p.id)) {
        map.set(p.id, p);
      }
    }
    return Array.from(map.values());
  }, [fsProjects]);

  const notices = useMemo<DistrictNotice[]>(() => {
    return fsNotices.filter((n) => n.isPublished !== false);
  }, [fsNotices]);

  const news = useMemo<NewsItem[]>(() => {
    const map = new Map<string, NewsItem>();
    for (const n of fsNews) {
      map.set(n.id, n);
    }
    for (const n of INITIAL_NEWS) {
      if (!map.has(n.id)) {
        map.set(n.id, n);
      }
    }
    return Array.from(map.values());
  }, [fsNews]);

  const events = useMemo<EventItem[]>(() => {
    const map = new Map<string, EventItem>();
    for (const e of fsEvents) {
      map.set(e.id, e);
    }
    for (const e of INITIAL_EVENTS) {
      if (!map.has(e.id)) {
        map.set(e.id, e);
      }
    }
    return Array.from(map.values());
  }, [fsEvents]);

  const district = useMemo<District>(() => {
    if (fsDistrict) return fsDistrict;
    return {
      ...INITIAL_DISTRICT,
      totalClubs: clubs.length,
      totalMembers: members.length,
      totalProjects: welfareProjects.length,
    };
  }, [fsDistrict, clubs.length, members.length, welfareProjects.length]);

  // ================= FIRESTORE WRITE OPERATIONS =================

  const updateDistrict = async (data: Partial<District>) => {
    const uid = requireAdminUid();
    const merged: District = { ...district, ...data };
    const docRef = doc(db, 'district_settings', 'main');
    try {
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        await updateDoc(docRef, {
          name: clampString(merged.name, 150),
          code: clampString(merged.code, 32),
          tagline: clampString(merged.tagline, 200),
          description: clampString(merged.description, 2000),
          establishedYear: Number(merged.establishedYear) || 1978,
          totalClubs: Number(merged.totalClubs) || 0,
          totalMembers: Number(merged.totalMembers) || 0,
          totalProjects: Number(merged.totalProjects) || 0,
          peopleServed: Number(merged.peopleServed) || 0,
          headquarters: clampString(merged.headquarters, 250),
          isPublished: true,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          id: 'main',
          name: clampString(merged.name, 150),
          code: clampString(merged.code, 32),
          tagline: clampString(merged.tagline, 200),
          description: clampString(merged.description, 2000),
          establishedYear: Number(merged.establishedYear) || 1978,
          totalClubs: Number(merged.totalClubs) || 0,
          totalMembers: Number(merged.totalMembers) || 0,
          totalProjects: Number(merged.totalProjects) || 0,
          peopleServed: Number(merged.peopleServed) || 0,
          headquarters: clampString(merged.headquarters, 250),
          isPublished: true,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'district_settings/main');
    }
  };

  const addClub = async (club: Omit<Club, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('lc', `${club.name}-${Date.now()}`);
    const slug = toValidSlug(club.slug || club.name);
    const clubRef = doc(db, 'clubs', id);
    const privateRef = doc(db, 'clubs', id, 'private', 'contact');

    try {
      await setDoc(clubRef, {
        id,
        slug,
        name: clampString(club.name, 200) || 'Lions Club',
        cityId: clampString(club.cityId || 'bhubaneswar', 64).toLowerCase().replace(/[^a-z0-9_-]/g, '-'),
        cityName: clampString(club.cityName || 'Bhubaneswar', 100),
        clubId: clampString(club.clubId || '00000', 40),
        region: clampString(club.region, 40),
        zone: clampString(club.zone, 40),
        charterDate: clampString(club.charterDate || '2026', 40),
        inaugurationDate: clampString(club.inaugurationDate, 40),
        sponsoredBy: clampString(club.sponsoredBy, 200),
        mjfCount: Number(club.mjfCount || 0),
        pmjfCount: Number(club.pmjfCount || 0),
        memberCount: Number(club.memberCount || 0),
        meetingSchedule: clampString(club.meetingSchedule || 'Monthly Meeting', 150),
        venue: clampString(club.venue || 'Odisha', 250),
        website: clampString(club.website, 300),
        description: clampString(club.description, 2000),
        about: clampString(club.about, 4000),
        motto: clampString(club.motto || 'We Serve', 120),
        coverImage: clampString(club.coverImage, 500),
        isPublished: true,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(privateRef, {
        clubDocId: id,
        email: clampString(club.email, 200),
        phone: clampString(club.phone, 40),
        address: clampString(club.address, 300),
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `clubs/${id}`);
    }
  };

  const updateClub = async (id: string, data: Partial<Club>) => {
    const uid = requireAdminUid();
    const clubRef = doc(db, 'clubs', id);
    const privateRef = doc(db, 'clubs', id, 'private', 'contact');
    try {
      const existingSnap = await getDoc(clubRef);
      if (existingSnap.exists()) {
        await updateDoc(clubRef, {
          ...(data.name !== undefined ? { name: clampString(data.name, 200), slug: toValidSlug(data.slug || data.name) } : {}),
          ...(data.cityId !== undefined ? { cityId: clampString(data.cityId, 64).toLowerCase().replace(/[^a-z0-9_-]/g, '-') } : {}),
          ...(data.cityName !== undefined ? { cityName: clampString(data.cityName, 100) } : {}),
          ...(data.clubId !== undefined ? { clubId: clampString(data.clubId, 40) } : {}),
          ...(data.region !== undefined ? { region: clampString(data.region, 40) } : {}),
          ...(data.zone !== undefined ? { zone: clampString(data.zone, 40) } : {}),
          ...(data.charterDate !== undefined ? { charterDate: clampString(data.charterDate, 40) } : {}),
          ...(data.inaugurationDate !== undefined ? { inaugurationDate: clampString(data.inaugurationDate, 40) } : {}),
          ...(data.sponsoredBy !== undefined ? { sponsoredBy: clampString(data.sponsoredBy, 200) } : {}),
          ...(data.memberCount !== undefined ? { memberCount: Number(data.memberCount) } : {}),
          ...(data.meetingSchedule !== undefined ? { meetingSchedule: clampString(data.meetingSchedule, 150) } : {}),
          ...(data.venue !== undefined ? { venue: clampString(data.venue, 250) } : {}),
          ...(data.website !== undefined ? { website: clampString(data.website, 300) } : {}),
          ...(data.description !== undefined ? { description: clampString(data.description, 2000) } : {}),
          ...(data.about !== undefined ? { about: clampString(data.about, 4000) } : {}),
          ...(data.motto !== undefined ? { motto: clampString(data.motto, 120) } : {}),
          ...(data.coverImage !== undefined ? { coverImage: clampString(data.coverImage, 500) } : {}),
          updatedAt: serverTimestamp(),
        });

        if (data.email !== undefined || data.phone !== undefined || data.address !== undefined) {
          const privSnap = await getDoc(privateRef);
          if (privSnap.exists()) {
            await updateDoc(privateRef, {
              ...(data.email !== undefined ? { email: clampString(data.email, 200) } : {}),
              ...(data.phone !== undefined ? { phone: clampString(data.phone, 40) } : {}),
              ...(data.address !== undefined ? { address: clampString(data.address, 300) } : {}),
              updatedBy: uid,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(privateRef, {
              clubDocId: id,
              email: clampString(data.email, 200),
              phone: clampString(data.phone, 40),
              address: clampString(data.address, 300),
              updatedBy: uid,
              updatedAt: serverTimestamp(),
            });
          }
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `clubs/${id}`);
    }
  };

  const deleteClub = async (id: string) => {
    requireAdminUid();
    try {
      const privateRef = doc(db, 'clubs', id, 'private', 'contact');
      const privSnap = await getDoc(privateRef);
      if (privSnap.exists()) {
        await deleteDoc(privateRef);
      }
      await deleteDoc(doc(db, 'clubs', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `clubs/${id}`);
    }
  };

  const getClubPrivateContact = async (clubDocId: string) => {
    try {
      const snap = await getDoc(doc(db, 'clubs', clubDocId, 'private', 'contact'));
      if (!snap.exists()) return null;
      const d = snap.data();
      return {
        email: String(d.email || ''),
        phone: String(d.phone || ''),
        address: String(d.address || ''),
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `clubs/${clubDocId}/private/contact`);
    }
  };

  const addMember = async (member: Omit<Member, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('mem', `${member.name}-${Date.now()}`);
    const slug = toValidSlug(member.slug || member.name);
    const memberRef = doc(db, 'club_members', id);
    const privateRef = doc(db, 'club_members', id, 'private', 'contact');

    try {
      await setDoc(memberRef, {
        id,
        clubId: clampString(member.clubId || clubs[0]?.id || 'lc-aska', 128),
        slNo: typeof member.slNo === 'number' ? member.slNo : 0,
        slug,
        name: clampString(member.name, 150) || 'LN. Member',
        designation: clampString(member.designation || 'Member', 100),
        memberId: clampString(member.memberId || `MEM-${Date.now()}`, 50),
        profession: clampString(member.profession, 120),
        joinedDate: clampString(member.joinedDate || '2026', 40),
        memberType: clampString(member.memberType || 'Active Member', 60),
        photoUrl: clampString(member.photoUrl, 500),
        about: clampString(member.about, 1500),
        isLeader: Boolean(member.isLeader),
        isExecutive: Boolean(member.isExecutive),
        isPublished: true,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(privateRef, {
        memberDocId: id,
        email: clampString(member.email, 200),
        phone: clampString(member.phone, 40),
        address: clampString(member.address, 300),
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `club_members/${id}`);
    }
  };

  const updateMember = async (id: string, data: Partial<Member>) => {
    const uid = requireAdminUid();
    const memberRef = doc(db, 'club_members', id);
    const privateRef = doc(db, 'club_members', id, 'private', 'contact');
    try {
      await updateDoc(memberRef, {
        ...(data.clubId !== undefined ? { clubId: clampString(data.clubId, 128) } : {}),
        ...(data.name !== undefined ? { name: clampString(data.name, 150), slug: toValidSlug(data.slug || data.name) } : {}),
        ...(data.designation !== undefined ? { designation: clampString(data.designation, 100) } : {}),
        ...(data.memberId !== undefined ? { memberId: clampString(data.memberId, 50) } : {}),
        ...(data.profession !== undefined ? { profession: clampString(data.profession, 120) } : {}),
        ...(data.joinedDate !== undefined ? { joinedDate: clampString(data.joinedDate, 40) } : {}),
        ...(data.memberType !== undefined ? { memberType: clampString(data.memberType, 60) } : {}),
        ...(data.photoUrl !== undefined ? { photoUrl: clampString(data.photoUrl, 500) } : {}),
        ...(data.about !== undefined ? { about: clampString(data.about, 1500) } : {}),
        ...(data.isLeader !== undefined ? { isLeader: Boolean(data.isLeader) } : {}),
        ...(data.isExecutive !== undefined ? { isExecutive: Boolean(data.isExecutive) } : {}),
        updatedAt: serverTimestamp(),
      });

      if (data.email !== undefined || data.phone !== undefined || data.address !== undefined) {
        const privSnap = await getDoc(privateRef);
        if (privSnap.exists()) {
          await updateDoc(privateRef, {
            ...(data.email !== undefined ? { email: clampString(data.email, 200) } : {}),
            ...(data.phone !== undefined ? { phone: clampString(data.phone, 40) } : {}),
            ...(data.address !== undefined ? { address: clampString(data.address, 300) } : {}),
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(privateRef, {
            memberDocId: id,
            email: clampString(data.email, 200),
            phone: clampString(data.phone, 40),
            address: clampString(data.address, 300),
            updatedBy: uid,
            updatedAt: serverTimestamp(),
          });
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `club_members/${id}`);
    }
  };

  const deleteMember = async (id: string) => {
    requireAdminUid();
    try {
      const privateRef = doc(db, 'club_members', id, 'private', 'contact');
      const privSnap = await getDoc(privateRef);
      if (privSnap.exists()) {
        await deleteDoc(privateRef);
      }
      await deleteDoc(doc(db, 'club_members', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `club_members/${id}`);
    }
  };

  const getMemberPrivateContact = async (memberDocId: string) => {
    try {
      const snap = await getDoc(doc(db, 'club_members', memberDocId, 'private', 'contact'));
      if (!snap.exists()) return null;
      const d = snap.data();
      return {
        email: String(d.email || ''),
        phone: String(d.phone || ''),
        address: String(d.address || ''),
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `club_members/${memberDocId}/private/contact`);
    }
  };

  const addWelfareProject = async (project: Omit<WelfareProject, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('proj', `${project.title}-${Date.now()}`);
    const slug = toValidSlug(project.slug || project.title);
    const organizerType = project.organizerType === 'governor' ? 'governor' : 'club';
    const rawPhotoItems = Array.isArray(project.photoItems) ? project.photoItems.slice(0, 10) : [];
    const galleryImages =
      rawPhotoItems.length > 0
        ? rawPhotoItems.map((item) => clampString(item.url, 500)).filter(Boolean)
        : Array.isArray(project.galleryImages)
        ? project.galleryImages.slice(0, 10).map((u) => clampString(u, 500)).filter(Boolean)
        : [];
    const photoHeadings = rawPhotoItems.map((item) => clampString(item.heading, 200));
    const photoSubheadings = rawPhotoItems.map((item) => clampString(item.subheading, 1000));
    const coverImage = clampString(project.imageUrl || project.heroImage || galleryImages[0], 500);

    try {
      await setDoc(doc(db, 'welfare_projects', id), {
        id,
        slug,
        title: clampString(project.title, 200) || 'Welfare Activity',
        category: clampString(project.category || 'Health', 60),
        organizerType,
        clubId: clampString(
          organizerType === 'governor' ? 'district-governor' : project.clubId || clubs[0]?.id || 'lc-aska',
          128
        ),
        clubName: clampString(
          organizerType === 'governor' ? 'District Governor' : project.clubName || 'Lions Club',
          200
        ),
        date: clampString(project.date || '2026', 60),
        location: clampString(project.location || 'Odisha', 200),
        beneficiariesCount: clampString(project.beneficiariesCount || '100+ Beneficiaries', 80),
        summary: clampString(project.summary || project.title, 600),
        description: clampString(project.description || project.summary, 4000),
        imageUrl: coverImage,
        galleryImages: galleryImages.length > 0 ? galleryImages : coverImage ? [coverImage] : [],
        photoHeadings,
        photoSubheadings,
        isFeatured: Boolean(project.isFeatured),
        isPublished: project.isPublished !== false,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `welfare_projects/${id}`);
    }
  };

  const updateWelfareProject = async (id: string, data: Partial<WelfareProject>) => {
    requireAdminUid();
    const rawPhotoItems = Array.isArray(data.photoItems) ? data.photoItems.slice(0, 10) : undefined;
    const galleryImages = rawPhotoItems
      ? rawPhotoItems.map((item) => clampString(item.url, 500)).filter(Boolean)
      : Array.isArray(data.galleryImages)
      ? data.galleryImages.slice(0, 10).map((u) => clampString(u, 500)).filter(Boolean)
      : undefined;
    const photoHeadings = rawPhotoItems ? rawPhotoItems.map((item) => clampString(item.heading, 200)) : undefined;
    const photoSubheadings = rawPhotoItems ? rawPhotoItems.map((item) => clampString(item.subheading, 1000)) : undefined;

    try {
      await updateDoc(doc(db, 'welfare_projects', id), {
        ...(data.title !== undefined ? { title: clampString(data.title, 200), slug: toValidSlug(data.slug || data.title) } : {}),
        ...(data.category !== undefined ? { category: clampString(data.category, 60) } : {}),
        ...(data.organizerType !== undefined
          ? { organizerType: data.organizerType === 'governor' ? 'governor' : 'club' }
          : {}),
        ...(data.clubId !== undefined ? { clubId: clampString(data.clubId, 128) } : {}),
        ...(data.clubName !== undefined ? { clubName: clampString(data.clubName, 200) } : {}),
        ...(data.date !== undefined ? { date: clampString(data.date, 60) } : {}),
        ...(data.location !== undefined ? { location: clampString(data.location, 200) } : {}),
        ...(data.beneficiariesCount !== undefined ? { beneficiariesCount: clampString(data.beneficiariesCount, 80) } : {}),
        ...(data.summary !== undefined ? { summary: clampString(data.summary, 600) } : {}),
        ...(data.description !== undefined ? { description: clampString(data.description, 4000) } : {}),
        ...(data.imageUrl !== undefined || data.heroImage !== undefined
          ? { imageUrl: clampString(data.imageUrl ?? data.heroImage, 500) }
          : {}),
        ...(galleryImages !== undefined ? { galleryImages } : {}),
        ...(photoHeadings !== undefined ? { photoHeadings } : {}),
        ...(photoSubheadings !== undefined ? { photoSubheadings } : {}),
        ...(data.isFeatured !== undefined ? { isFeatured: Boolean(data.isFeatured) } : {}),
        ...(data.isPublished !== undefined ? { isPublished: Boolean(data.isPublished) } : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `welfare_projects/${id}`);
    }
  };

  const deleteWelfareProject = async (id: string) => {
    requireAdminUid();
    try {
      await deleteDoc(doc(db, 'welfare_projects', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `welfare_projects/${id}`);
    }
  };

  const addNotice = async (notice: Omit<DistrictNotice, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('notice', `${notice.title}-${Date.now()}`);
    const validTones: NoticeTagTone[] = ['amber', 'blue', 'emerald', 'rose', 'purple', 'slate'];
    const tagTone: NoticeTagTone = validTones.includes(notice.tagTone) ? notice.tagTone : 'amber';
    try {
      await setDoc(doc(db, 'notices', id), {
        id,
        title: clampString(notice.title, 200) || 'Official Notice',
        tag: clampString(notice.tag || 'Announcement', 60),
        tagTone,
        content: clampString(notice.content || notice.message, 400),
        message: clampString(notice.message || notice.content, 5000),
        date: clampString(notice.date || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), 60),
        eventDate: clampString(notice.eventDate, 120),
        location: clampString(notice.location, 200),
        importantNote: clampString(notice.importantNote, 500),
        attachmentUrl: clampString(notice.attachmentUrl, 500),
        issuedBy: clampString(notice.issuedBy || 'Lion Er. Aswini Kumar Dash', 150),
        isPinned: Boolean(notice.isPinned),
        isPublished: notice.isPublished !== false,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `notices/${id}`);
    }
  };

  const updateNotice = async (id: string, data: Partial<DistrictNotice>) => {
    requireAdminUid();
    const validTones: NoticeTagTone[] = ['amber', 'blue', 'emerald', 'rose', 'purple', 'slate'];
    try {
      await updateDoc(doc(db, 'notices', id), {
        ...(data.title !== undefined ? { title: clampString(data.title, 200) } : {}),
        ...(data.tag !== undefined ? { tag: clampString(data.tag, 60) } : {}),
        ...(data.tagTone !== undefined && validTones.includes(data.tagTone) ? { tagTone: data.tagTone } : {}),
        ...(data.content !== undefined ? { content: clampString(data.content, 400) } : {}),
        ...(data.message !== undefined ? { message: clampString(data.message, 5000) } : {}),
        ...(data.date !== undefined ? { date: clampString(data.date, 60) } : {}),
        ...(data.eventDate !== undefined ? { eventDate: clampString(data.eventDate, 120) } : {}),
        ...(data.location !== undefined ? { location: clampString(data.location, 200) } : {}),
        ...(data.importantNote !== undefined ? { importantNote: clampString(data.importantNote, 500) } : {}),
        ...(data.attachmentUrl !== undefined ? { attachmentUrl: clampString(data.attachmentUrl, 500) } : {}),
        ...(data.issuedBy !== undefined ? { issuedBy: clampString(data.issuedBy, 150) } : {}),
        ...(data.isPinned !== undefined ? { isPinned: Boolean(data.isPinned) } : {}),
        ...(data.isPublished !== undefined ? { isPublished: Boolean(data.isPublished) } : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `notices/${id}`);
    }
  };

  const deleteNotice = async (id: string) => {
    requireAdminUid();
    try {
      await deleteDoc(doc(db, 'notices', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `notices/${id}`);
    }
  };

  const addNews = async (newsItem: Omit<NewsItem, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('news', `${newsItem.title}-${Date.now()}`);
    const slug = toValidSlug(newsItem.slug || newsItem.title);
    try {
      await setDoc(doc(db, 'news_items', id), {
        id,
        slug,
        title: clampString(newsItem.title, 200) || 'District News',
        date: clampString(newsItem.date || '2026', 60),
        category: clampString(newsItem.category || 'District News', 60),
        author: clampString(newsItem.author || 'District Cabinet', 120),
        summary: clampString(newsItem.summary || newsItem.title, 600),
        content: clampString(newsItem.content || newsItem.summary, 5000),
        imageUrl: clampString(newsItem.imageUrl, 500),
        readTime: clampString(newsItem.readTime || '3 min read', 40),
        isPublished: true,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `news_items/${id}`);
    }
  };

  const updateNews = async (id: string, data: Partial<NewsItem>) => {
    requireAdminUid();
    try {
      await updateDoc(doc(db, 'news_items', id), {
        ...(data.title !== undefined ? { title: clampString(data.title, 200), slug: toValidSlug(data.slug || data.title) } : {}),
        ...(data.date !== undefined ? { date: clampString(data.date, 60) } : {}),
        ...(data.category !== undefined ? { category: clampString(data.category, 60) } : {}),
        ...(data.author !== undefined ? { author: clampString(data.author, 120) } : {}),
        ...(data.summary !== undefined ? { summary: clampString(data.summary, 600) } : {}),
        ...(data.content !== undefined ? { content: clampString(data.content, 5000) } : {}),
        ...(data.imageUrl !== undefined ? { imageUrl: clampString(data.imageUrl, 500) } : {}),
        ...(data.readTime !== undefined ? { readTime: clampString(data.readTime, 40) } : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `news_items/${id}`);
    }
  };

  const deleteNews = async (id: string) => {
    requireAdminUid();
    try {
      await deleteDoc(doc(db, 'news_items', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `news_items/${id}`);
    }
  };

  const addEvent = async (eventItem: Omit<EventItem, 'id'>) => {
    const uid = requireAdminUid();
    const id = toValidId('event', `${eventItem.title}-${Date.now()}`);
    const slug = toValidSlug(eventItem.slug || eventItem.title);
    const normalizedStatus =
      eventItem.status === 'ongoing' || eventItem.status === 'past' ? eventItem.status : 'upcoming';
    try {
      await setDoc(doc(db, 'district_events', id), {
        id,
        slug,
        title: clampString(eventItem.title, 200) || 'District Event',
        date: clampString(eventItem.date || '2026', 60),
        time: clampString(eventItem.time || '10:00 AM', 80),
        venue: clampString(eventItem.venue || 'District Auditorium', 200),
        location: clampString(eventItem.location || 'Odisha', 200),
        organizer: clampString(eventItem.organizer || 'District Cabinet 322C4', 150),
        status: normalizedStatus,
        summary: clampString(eventItem.summary || eventItem.description, 600),
        description: clampString(eventItem.description || eventItem.summary || eventItem.title, 4000),
        bannerImage: clampString(eventItem.bannerImage, 500),
        registrationOpen: Boolean(eventItem.registrationOpen),
        isPublished: true,
        createdBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `district_events/${id}`);
    }
  };

  const updateEvent = async (id: string, data: Partial<EventItem>) => {
    requireAdminUid();
    try {
      await updateDoc(doc(db, 'district_events', id), {
        ...(data.title !== undefined ? { title: clampString(data.title, 200), slug: toValidSlug(data.slug || data.title) } : {}),
        ...(data.date !== undefined ? { date: clampString(data.date, 60) } : {}),
        ...(data.time !== undefined ? { time: clampString(data.time, 80) } : {}),
        ...(data.venue !== undefined ? { venue: clampString(data.venue, 200) } : {}),
        ...(data.location !== undefined ? { location: clampString(data.location, 200) } : {}),
        ...(data.organizer !== undefined ? { organizer: clampString(data.organizer, 150) } : {}),
        ...(data.status !== undefined
          ? { status: data.status === 'ongoing' || data.status === 'past' ? data.status : 'upcoming' }
          : {}),
        ...(data.summary !== undefined ? { summary: clampString(data.summary, 600) } : {}),
        ...(data.description !== undefined ? { description: clampString(data.description, 4000) } : {}),
        ...(data.bannerImage !== undefined ? { bannerImage: clampString(data.bannerImage, 500) } : {}),
        ...(data.registrationOpen !== undefined ? { registrationOpen: Boolean(data.registrationOpen) } : {}),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `district_events/${id}`);
    }
  };

  const deleteEvent = async (id: string) => {
    requireAdminUid();
    try {
      await deleteDoc(doc(db, 'district_events', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `district_events/${id}`);
    }
  };

  const addAdminUser = async (uid: string, email: string) => {
    const currentUid = requireAdminUid();
    const cleanUid = uid.trim().replace(/[^a-zA-Z0-9_-]/g, '');
    if (!cleanUid) throw new Error('Valid Firebase Auth UID is required.');
    try {
      await setDoc(doc(db, 'admins', cleanUid), {
        uid: cleanUid,
        email: clampString(email, 200),
        role: 'admin',
        addedBy: currentUid,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
    }
  };

  const deleteAdminUser = async (uid: string) => {
    requireAdminUid();
    try {
      await deleteDoc(doc(db, 'admins', uid));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
    }
  };

  // Local auxiliary methods retained for compatibility
  const addArea = (area: Omit<AreaLocation, 'id'>) => {
    const id = area.name.toLowerCase().replace(/\s+/g, '-');
    setCustomAreas((prev) => [...prev, { ...area, id }]);
  };
  const updateArea = (id: string, data: Partial<AreaLocation>) => {
    setCustomAreas((prev) => prev.map((a) => (a.id === id ? { ...a, ...data } : a)));
  };
  const deleteArea = (id: string) => {
    setCustomAreas((prev) => prev.filter((a) => a.id !== id));
  };

  const addDistrictLeader = (leader: Omit<DistrictLeader, 'id'>) => {
    const id = 'lead-' + leader.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setDistrictLeaders((prev) => [...prev, { ...leader, id }]);
  };
  const updateDistrictLeader = (id: string, data: Partial<DistrictLeader>) => {
    setDistrictLeaders((prev) => prev.map((l) => (l.id === id ? { ...l, ...data } : l)));
  };
  const deleteDistrictLeader = (id: string) => {
    setDistrictLeaders((prev) => prev.filter((l) => l.id !== id));
  };

  const addReport = (report: Omit<ReportDocument, 'id'>) => {
    const id = 'rep-' + Date.now();
    setReports((prev) => [{ ...report, id }, ...prev]);
  };
  const updateReport = (id: string, data: Partial<ReportDocument>) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
  };
  const deleteReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const resetToDefaults = () => {
    setCustomAreas(INITIAL_AREAS);
    setDistrictLeaders(
      INITIAL_DISTRICT_LEADERS.map((leader) => ({
        ...leader,
        name: leader.name.replace(/^Lion\s+/i, ''),
      }))
    );
    setReports(INITIAL_REPORTS);
  };

  return (
    <DataContext.Provider
      value={{
        district,
        areas,
        clubs,
        members,
        districtLeaders,
        welfareProjects,
        notices,
        news,
        events,
        reports,
        firestoreData: {
          districtSettings: fsDistrict,
          clubs: fsClubs,
          members: fsMembers,
          welfareProjects: fsProjects,
          notices: fsNotices,
          news: fsNews,
          events: fsEvents,
          admins: fsAdmins,
        },
        firestoreLoading,
        updateDistrict,
        addArea,
        updateArea,
        deleteArea,
        addClub,
        updateClub,
        deleteClub,
        getClubPrivateContact,
        addMember,
        updateMember,
        deleteMember,
        getMemberPrivateContact,
        addDistrictLeader,
        updateDistrictLeader,
        deleteDistrictLeader,
        addWelfareProject,
        updateWelfareProject,
        deleteWelfareProject,
        addNotice,
        updateNotice,
        deleteNotice,
        addNews,
        updateNews,
        deleteNews,
        addEvent,
        updateEvent,
        deleteEvent,
        addReport,
        updateReport,
        deleteReport,
        addAdminUser,
        deleteAdminUser,
        resetToDefaults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
