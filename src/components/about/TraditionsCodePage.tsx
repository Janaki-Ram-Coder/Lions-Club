import React, { useState } from 'react';
import {
  ArrowLeft,
  Home,
  Scale,
  HandHeart,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  X,
  Users,
  Settings,
  Globe,
  Landmark,
  Handshake,
  Megaphone,
  Heart,
  Target,
  FileText,
  Lightbulb,
} from 'lucide-react';

interface TraditionsCodePageProps {
  onNavigate: (path: string) => void;
}

interface EthicItem {
  id: number;
  shortTitle: string;
  fullText: string;
}

const ETHICS_ITEMS: EthicItem[] = [
  {
    id: 1,
    shortTitle: 'Show faith in the worthiness of my vocation...',
    fullText:
      'Show faith in the worthiness of my vocation by industrious application to the end that I may merit a reputation for quality of service.',
  },
  {
    id: 2,
    shortTitle: 'Seek success and to demand all fair remuneration...',
    fullText:
      'Seek success and to demand all fair remuneration or profit as my just due, but to accept no profit or success, at the price of my own self-respect loss because of unfair advantage taken or because of questionable acts on my part.',
  },
  {
    id: 3,
    shortTitle: "Build my business without tearing down another's...",
    fullText:
      "Build my business without tearing down another's; to be loyal to my clients or customers and true to myself.",
  },
  {
    id: 4,
    shortTitle: 'Whenever a doubt arises as to the right or ethics...',
    fullText:
      'Whenever a doubt arises as to the right or ethics of my position or action towards others, to resolve such doubt against myself.',
  },
  {
    id: 5,
    shortTitle: 'Hold friendship as an end and not as a means...',
    fullText:
      'Hold friendship as an end and not as a means. To hold that true friendship exits not on account of service performed by one to another, but that true friendship demand nothing but accepts service in the spirit in which it is given.',
  },
  {
    id: 6,
    shortTitle: 'Always to bear in mind my obligations as a citizen...',
    fullText:
      'Always to bear in mind my obligations as a citizen of my nation, my state and my community, and to give them my unswerving loyalty in word, act and deed. To give them freely of my time, labour and means.',
  },
  {
    id: 7,
    shortTitle: 'To aid others by giving my sympathy to those in distress...',
    fullText:
      'To aid others by giving my sympathy to those in distress, my aid to the weak and my substance to the needy.',
  },
  {
    id: 8,
    shortTitle: 'To be careful with my criticism and liberal with my praise...',
    fullText:
      'To be careful with my criticism and liberal with my praise; to build up and not destroy.',
  },
];

interface PurposeItem {
  id: number;
  iconName: 'users' | 'settings' | 'globe' | 'landmark' | 'community' | 'handshake' | 'megaphone' | 'heart';
  shortText: string;
  fullText: string;
}

const PURPOSE_ITEMS: PurposeItem[] = [
  {
    id: 1,
    iconName: 'users',
    shortText: 'To organise, charter and supervise service clubs to be known as Lions Clubs.',
    fullText: 'To organise, charter and supervise service clubs to be known as Lions Clubs.',
  },
  {
    id: 2,
    iconName: 'settings',
    shortText: 'To coordinate the activities & standardize the administration of Lions Clubs.',
    fullText: 'To coordinate the activities & standardize the administration of Lions Clubs.',
  },
  {
    id: 3,
    iconName: 'globe',
    shortText: 'To create and foster a spirit of understanding among the people of the world.',
    fullText: 'To create and foster a spirit of understanding among the people of the world.',
  },
  {
    id: 4,
    iconName: 'landmark',
    shortText: 'To promote the principles of good governance and good citizenship.',
    fullText: 'To promote the principles of good governance and good citizenship.',
  },
  {
    id: 5,
    iconName: 'community',
    shortText: 'To take an active interest in the civic, cultural, social and moral welfare of the community.',
    fullText: 'To take an active interest in the civic, cultural, social and moral welfare of the community.',
  },
  {
    id: 6,
    iconName: 'handshake',
    shortText: 'To unite the clubs in the bonds of friendship, good fellowship and mutual understanding.',
    fullText: 'To unite the clubs in the bonds of friendship, good fellowship and mutual understanding.',
  },
  {
    id: 7,
    iconName: 'megaphone',
    shortText: 'To provide a forum for the open discussion of all matters of public interest, provided, however, that partisan politics and sectarian religion shall not be debated by club members.',
    fullText: 'To provide a forum for the open discussion of all matters of public interest, provided, however, that partisan politics and sectarian religion shall not be debated by club members.',
  },
  {
    id: 8,
    iconName: 'heart',
    shortText: 'To encourage service minded people to serve their community without personal financial reward and to encourage efficiency and promote high ethical standards in commerce, industry, professions, public works and private endeavours.',
    fullText: 'To encourage service minded people to serve their community without personal financial reward and to encourage efficiency and promote high ethical standards in commerce, industry, professions, public works and private endeavours.',
  },
];

const LION_OBLIGATIONS: string[] = [
  'I have an obligation to my Lions to give freely my time and talents as circumstances permit.',
  'Always be available for the club committees and other assignments.',
  'Attend all club meetings unless out of town or ill.',
  'Make up missed meetings and report to secretary so that club’s attendance record is not affected by my absence.',
  'Give lionism the preference in case of conflicting dates.',
  'Participate in all affairs and activities of the club.',
  'Be informed of the objectives and aims of Lionism and of the Club, District and International rules and practices.',
  'Support the Club Officers at all times.',
];

export const TraditionsCodePage: React.FC<TraditionsCodePageProps> = ({ onNavigate }) => {
  // Mobile accordion state for Code of Ethics
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});
  const [modalOpen, setModalOpen] = useState(false);

  // Mobile accordion state for Purpose of Lions International
  const [expandedPurposes, setExpandedPurposes] = useState<Record<number, boolean>>({});

  // Mobile accordion / see more state for Motto & Slogan
  const [mottoExpanded, setMottoExpanded] = useState<{
    meaning?: boolean;
    history?: boolean;
    obligations?: boolean;
  }>({});

  const toggleMottoSection = (key: 'meaning' | 'history' | 'obligations') => {
    setMottoExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const areAllExpanded = ETHICS_ITEMS.every((item) => expandedItems[item.id]);

  const toggleAllMobile = () => {
    if (areAllExpanded) {
      setExpandedItems({});
    } else {
      const all: Record<number, boolean> = {};
      ETHICS_ITEMS.forEach((item) => {
        all[item.id] = true;
      });
      setExpandedItems(all);
    }
  };

  const togglePurpose = (id: number) => {
    setExpandedPurposes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const areAllPurposesExpanded = PURPOSE_ITEMS.every((item) => expandedPurposes[item.id]);

  const toggleAllPurposesMobile = () => {
    if (areAllPurposesExpanded) {
      setExpandedPurposes({});
    } else {
      const all: Record<number, boolean> = {};
      PURPOSE_ITEMS.forEach((item) => {
        all[item.id] = true;
      });
      setExpandedPurposes(all);
    }
  };

  const renderPurposeIcon = (iconName: PurposeItem['iconName']) => {
    switch (iconName) {
      case 'users':
      case 'community':
        return <Users className="w-5 h-5 text-amber-400" />;
      case 'settings':
        return <Settings className="w-5 h-5 text-amber-400" />;
      case 'globe':
        return <Globe className="w-5 h-5 text-amber-400" />;
      case 'landmark':
        return <Landmark className="w-5 h-5 text-amber-400" />;
      case 'handshake':
        return <Handshake className="w-5 h-5 text-amber-400" />;
      case 'megaphone':
        return <Megaphone className="w-5 h-5 text-amber-400" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-amber-400" />;
      default:
        return <Users className="w-5 h-5 text-amber-400" />;
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-amber-400 selection:text-[#0b1e3b]">
      {/* 0. Top Navigation Bar: Back to Main Page & Breadcrumb & Quick Jumps */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Back to Main Page Button */}
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0b1e3b] hover:bg-[#07152b] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Page</span>
            </button>

            {/* Breadcrumb Trail */}
            <nav className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-500 font-medium">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#0b1e3b] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <span>/</span>
              <span className="text-slate-500">About Us</span>
              <span>/</span>
              <span className="text-[#0b1e3b] font-semibold">Tradition &amp; Code</span>
            </nav>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. FIRST: FLAG SALUTATION SECTION                                         */}
      {/* ========================================================================= */}
      <section id="flag-salutation" className="w-full">
        {/* Curved Hero Header Banner: FLAG SALUTATION */}
        <div className="relative bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden text-white">
          {/* Subtle decorative Lion Crest Watermark */}
          <div className="absolute right-4 sm:right-12 -bottom-10 w-72 h-72 sm:w-96 sm:h-96 opacity-10 pointer-events-none select-none">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Emblem Watermark"
              className="w-full h-full object-contain filter invert"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8">
              {/* Left Column: Eyebrow + Main Title + Subtitle */}
              <div className="max-w-2xl">
                {/* Eyebrow: — ABOUT US */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="w-6 sm:w-8 h-1 bg-amber-400 rounded-full inline-block" />
                  <span className="text-xs sm:text-sm font-bold tracking-widest text-amber-400 uppercase">
                    ABOUT US
                  </span>
                </div>

                {/* Main Headline: FLAG SALUTATION */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight">
                  <span className="text-white">FLAG </span>
                  <span className="text-[#f59e0b]">SALUTATION</span>
                </h1>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans mt-3 leading-relaxed max-w-xl">
                  A tribute to our National Flag and the values it represents.
                </p>
              </div>

              {/* Right Column: Handwritten Golden Callout (DESKTOP ONLY) */}
              <div className="hidden md:flex shrink-0 flex-col items-start md:items-end self-start md:self-center pt-2 md:pt-0">
                <div className="text-left md:text-right transform md:-rotate-3">
                  <span className="font-['Caveat',cursive] text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-300 leading-tight block drop-shadow-sm tracking-wide">
                    Service<br />Builds a<br />Better World
                  </span>
                  <div className="w-24 sm:w-32 h-1 bg-amber-400 rounded-full mt-1.5 md:ml-auto transform -rotate-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Curved Wave Divider to White Content Area */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
            <svg
              className="relative block w-full h-8 sm:h-12 lg:h-16"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C380,45 1060,45 1440,0 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,0 C380,45 1060,45 1440,0"
                stroke="#f59e0b"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Flag Salutation Body */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8 w-full">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-200/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
              
              {/* Left Column (Desktop) / Top Section (Mobile): Flag Image Card */}
              <div className="lg:col-span-5 w-full flex justify-center">
                <div className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-full rounded-2xl sm:rounded-3xl overflow-hidden relative shadow-lg border border-slate-200 bg-[#092247] aspect-[3/4] flex flex-col justify-between">
                  
                  {/* Sky & Flag Background Photo */}
                  <img
                    src="images/indian-flag.jpg"
                    alt="National Flag of India"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.getAttribute('src') !== '/images/indian-flag.jpg') {
                        target.src = '/images/indian-flag.jpg';
                      } else {
                        target.src = 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=1200&q=80';
                      }
                    }}
                  />

                  {/* Soft Gradient Overlay for Readability and Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#081d3d]/70 via-transparent to-[#081d3d]/30 pointer-events-none" />

                  {/* Top Badge: Pure Logos without Backgrounds + DISTRICT 322C4 */}
                  <div className="relative z-10 pt-6 sm:pt-7 px-4 text-center flex flex-col items-center">
                    <div className="flex items-center justify-center gap-4 sm:gap-6">
                      {/* Lions International Club Emblem - Pure Logo with Drop Shadow */}
                      <img
                        src="images/Logo-LCI-Transparant.png"
                        alt="Lions International Emblem"
                        className="w-13 h-13 sm:w-16 sm:h-16 object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.7)]"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
                        }}
                      />

                      {/* Right side of club logo: Join Hands Theme Logo - Pure Logo with Drop Shadow */}
                      <img
                        src="images/joinlogo.png"
                        alt="Join Hands Theme Logo"
                        className="w-13 h-13 sm:w-16 sm:h-16 object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.7)]"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = '/images/joinlogo.png';
                        }}
                      />
                    </div>

                    {/* Flanked District Label: —— DISTRICT 322C4 —— */}
                    <div className="flex items-center justify-center gap-2.5 mt-3">
                      <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
                      <span className="text-[11px] sm:text-xs font-bold text-white tracking-widest uppercase font-serif drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        DISTRICT 322C4
                      </span>
                      <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
                    </div>
                  </div>

                  <div className="relative z-10 pb-4" />
                </div>
              </div>

              {/* Right Column (Desktop) / Bottom Section (Mobile): Salutation Text */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="w-10 sm:w-12 h-1 bg-amber-400 rounded-full mb-3" />

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0b1e3b] tracking-tight">
                  Our Flag Salutation
                </h2>

                <div className="w-12 sm:w-16 h-1 bg-amber-400 rounded-full mt-2 mb-6" />

                <div className="space-y-4 sm:space-y-5 text-slate-700 font-sans text-sm sm:text-base leading-relaxed">
                  <p>
                    We salute our National Flag, and pledge our allegiance to the same, Its honour and glory depend upon the zeal and assiduity with which each one of us shoulders our responsibilities of a good citizen.
                  </p>

                  <p>
                    Its glorious history written in letters of gold, inspires us to put in good work for the fair name of our Country.
                  </p>

                  <p>
                    We declare our unflinching loyalty to our National Flag and maintain that its course shall be our course and that each individual amongst us shall make genuine efforts to add to its lustre and glory and make it fly proudly aloft in the community of Nations.
                  </p>
                </div>

                {/* Centered Signoff: —— Jai Hind —— */}
                <div className="flex items-center justify-center gap-3 pt-6 sm:pt-8">
                  <span className="w-10 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
                  <span className="font-serif font-bold text-lg sm:text-xl text-[#0b1e3b] tracking-wide">
                    Jai Hind
                  </span>
                  <span className="w-10 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. NEXT: INVOCATION & LION'S PRAYER SECTION                               */}
      {/* ========================================================================= */}
      <section id="invocation-prayer" className="w-full border-t border-slate-200/80">
        {/* Curved Hero Header Banner: Invocation & Lion's Prayer */}
        <div className="relative bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden text-white">
          {/* Subtle decorative Lion Crest Watermark */}
          <div className="absolute right-4 sm:right-12 -bottom-10 w-72 h-72 sm:w-96 sm:h-96 opacity-10 pointer-events-none select-none">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions Emblem Watermark"
              className="w-full h-full object-contain filter invert"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-row items-center justify-between gap-4 sm:gap-8">
              {/* Left Column: Title + Subtitle */}
              <div className="max-w-2xl">
                {/* Headline: Invocation & Lion's Prayer */}
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight leading-tight">
                  <span className="text-white">Invocation </span>
                  <span className="text-[#f59e0b]">&amp; </span>
                  <br className="block sm:hidden" />
                  <span className="text-white">Lion&apos;s Prayer</span>
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans mt-2.5 sm:mt-3 leading-relaxed max-w-xl">
                  Let us begin with gratitude and continue with a shared commitment to serve humanity.
                </p>
              </div>

              {/* Right Column: Golden Handwritten Script (Responsive on Desktop & Mobile) */}
              <div className="shrink-0 flex flex-col items-end self-center pt-1 md:pt-0">
                <div className="text-right transform -rotate-3">
                  <span className="font-['Caveat',cursive] text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-300 leading-tight block drop-shadow-sm tracking-wide">
                    Service<br />Builds a<br />Better World
                  </span>
                  <div className="w-16 sm:w-28 lg:w-32 h-0.75 sm:h-1 bg-amber-400 rounded-full mt-1 sm:mt-1.5 ml-auto transform -rotate-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Curved Wave Divider with Gold Border Line */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
            <svg
              className="relative block w-full h-8 sm:h-12 lg:h-16"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C380,45 1060,45 1440,0 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,0 C380,45 1060,45 1440,0"
                stroke="#f59e0b"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8 space-y-6 sm:space-y-8">
          
          {/* =================================================================== */}
          {/* CARD 1: INVOCATION (Redesigned with Professional Icon & Heading)     */}
          {/* =================================================================== */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-200/90 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              
              {/* Left Column (Desktop) / Top (Mobile): Professional Icon, Heading, Odia & English Prayer */}
              <div className="lg:col-span-7">
                {/* Professional Invocation Heading & User Icon */}
                <div className="flex items-center gap-4 sm:gap-5 mb-5 sm:mb-6">
                  {/* Invocation Icon Box using user-provided public/images/icon.png */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0c234a] via-[#092247] to-[#061733] flex items-center justify-center shrink-0 shadow-md shadow-[#092247]/25 border border-amber-400/40 overflow-hidden p-1.5">
                    <img
                      src="images/icon.png"
                      alt="Invocation Icon"
                      className="w-full h-full object-contain rounded-xl"
                      onError={(e) => {
                        e.currentTarget.src = '/images/icon.png';
                      }}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-wider text-[#092247] font-sans">
                      INVOCATION
                    </h3>
                  </div>
                </div>

                {/* Odia Prayer (4 lines) */}
                <div className="space-y-1.5 sm:space-y-2 text-slate-800 font-sans text-sm sm:text-base leading-relaxed pl-1 sm:pl-2">
                  <p>ଆପୁଷ୍ୟାଣି ଦେବ ପରମେଶ୍ୱର ଦୟାମୟ ରହୁ,</p>
                  <p>ଆପୁଷ୍ୟାଣି ଦେବ ପରିବାରେ ସମାଜ ସଦୃଶ୍ୟ ରହୁ,</p>
                  <p>ଆପୁଷ୍ୟାଣି ଦେବ ଜଗତରେ ସମ୍ପାଦ ରହୁ,</p>
                  <p>ଆପୁଷ୍ୟାଣି ଦେବ ମନୁଷ୍ୟ ସେବାରେ ସହଯୋଗୀ ରହୁ।</p>
                </div>

                {/* English Prayer (5 lines, italicized) */}
                <div className="mt-5 sm:mt-6 space-y-1.5 sm:space-y-2 text-slate-700 italic font-serif text-sm sm:text-base leading-relaxed pl-1 sm:pl-2 border-t border-slate-100 pt-4">
                  <p>Let there be harmony in your thoughts</p>
                  <p>Let there be harmony in your gatherings</p>
                  <p>Let there be harmony in your brains and minds</p>
                  <p>Let there be harmony in your mutual help</p>
                  <p>Be you all be mutually co-operative in service.</p>
                </div>
              </div>

              {/* Right Column (Desktop) / Bottom (Mobile): Serene & Professional Framed Prayer Art */}
              <div className="lg:col-span-5 flex justify-center items-center">
                <div className="w-full max-w-[340px] sm:max-w-[380px] rounded-2xl overflow-hidden shadow-lg border border-amber-400/30 relative group bg-gradient-to-br from-[#081d3d] to-[#040f21] aspect-[4/3] sm:aspect-square flex items-center justify-center">
                  <img
                    src="images/invocation-peace.jpg"
                    alt="Hands joined in peaceful prayer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.getAttribute('src') !== '/images/invocation-peace.jpg') {
                        target.src = '/images/invocation-peace.jpg';
                      } else {
                        target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1000&q=85';
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061733]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

            </div>
          </div>

          {/* =================================================================== */}
          {/* CARD 2: LION'S PRAYER                                               */}
          {/* =================================================================== */}
          <div className="rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl relative overflow-hidden bg-gradient-to-br from-[#450f19] via-[#350811] to-[#24040a] text-white border border-amber-950/40">
            {/* Background Lions International Emblem Watermark */}
            <div className="absolute right-0 top-0 bottom-0 w-full sm:w-2/3 lg:w-1/2 pointer-events-none overflow-hidden flex items-center justify-end pr-6 sm:pr-10">
              <img
                src="images/Logo-LCI-Transparant.png"
                alt="Lions International Emblem"
                className="h-3/4 sm:h-5/6 object-contain opacity-25 filter drop-shadow-2xl"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
                }}
              />
            </div>

            {/* Bottom-right Golden Curved Arc Accent */}
            <div className="absolute -bottom-20 -right-12 w-64 h-64 sm:w-80 sm:h-80 rounded-full border-t-2 sm:border-t-3 border-amber-400/80 pointer-events-none transform -rotate-12" />

            {/* Prayer Content */}
            <div className="relative z-10 max-w-2xl">
              {/* Header: — LION'S PRAYER */}
              <div className="flex items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6">
                <span className="w-8 sm:w-10 h-1 bg-amber-400 rounded-full inline-block" />
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-amber-100 tracking-wider uppercase">
                  LION&apos;S PRAYER
                </h3>
              </div>

              {/* 10 Lines of the Lion's Prayer */}
              <div className="space-y-1.5 sm:space-y-2 text-slate-100 font-sans text-xs sm:text-sm md:text-base leading-relaxed">
                <p>When I attend my Lions Club and break bread at the table</p>
                <p>I give million thanks to God</p>
                <p>To know that I am able</p>
                <p>To meet there Brothers and Sisters</p>
                <p>Relax, play and sing to bear the speakers of the day</p>
                <p>The fine thought that they bring.</p>
                <p>I realise that I have a part in care for the blind also the</p>
                <p>underprivileged Let&apos;s keep them all in mind now as we do our</p>
                <p>daily tasks Pray God we do them gently.</p>
                <p className="pt-2 font-semibold text-amber-200 tracking-wide">
                  Then LIBERTY and INTELLIGENCE will be OUR NATION&apos;S SAFETY
                </p>
              </div>

              {/* District Directory Tag with Flanking Gold Lines */}
              <div className="flex items-center gap-3 pt-6 sm:pt-8 text-amber-300 font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase">
                <span className="w-8 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
                <span>DISTRICT DIRECTORY - 2026-27</span>
                <span className="w-8 sm:w-16 h-0.5 bg-amber-400 rounded-full" />
              </div>
            </div>
          </div>

          {/* Centered Signoff: —— Together We Serve —— */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 pt-4 sm:pt-6 pb-2">
            <span className="w-12 sm:w-20 h-0.5 bg-amber-400 rounded-full" />
            <span className="font-serif font-bold text-xl sm:text-2xl text-[#0b1e3b] tracking-wide">
              Together We Serve
            </span>
            <span className="w-12 sm:w-20 h-0.5 bg-amber-400 rounded-full" />
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OUR VALUES & COMMITMENT SECTION (Lions Code of Ethics & Pledge)        */}
      {/* ========================================================================= */}
      <section id="values-commitment" className="w-full border-t border-slate-200/80">
        {/* Curved Hero Header Banner: Our Values & Commitment */}
        <div className="relative bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden text-white">
          {/* Lions International Emblem Watermark on right */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-2/5 lg:w-1/3 pointer-events-none overflow-hidden flex items-center justify-end pr-4 sm:pr-10">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Emblem"
              className="h-4/5 sm:h-[90%] object-contain opacity-25 filter drop-shadow-2xl"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-row items-center justify-between gap-4 sm:gap-8">
              {/* Left Column: Eyebrow + Main Title + Subtitle */}
              <div className="max-w-2xl">
                {/* Eyebrow: — ABOUT LIONS INTERNATIONAL */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="w-6 sm:w-8 h-1 bg-amber-400 rounded-full inline-block" />
                  <span className="text-xs sm:text-sm font-bold tracking-widest text-amber-400 uppercase">
                    ABOUT LIONS INTERNATIONAL
                  </span>
                </div>

                {/* Main Headline: Our Values & Commitment */}
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight leading-tight">
                  <span className="text-white">Our Values </span>
                  <span className="text-[#f59e0b]">&amp; </span>
                  <br className="block sm:hidden" />
                  <span className="text-white">Commitment</span>
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans mt-2.5 sm:mt-3 leading-relaxed max-w-xl">
                  Lions are guided by a strong set of values — service, integrity, friendship, citizenship and compassion — that inspire us to build a better tomorrow.
                </p>
              </div>

              {/* Right Column: Golden Script 'We Serve' */}
              <div className="shrink-0 flex flex-col items-end self-center pt-2 md:pt-0 relative z-10">
                <div className="text-right transform -rotate-6">
                  <span className="font-['Caveat',cursive] text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-300 leading-tight block drop-shadow-md tracking-wide">
                    We Serve
                  </span>
                  <div className="w-20 sm:w-32 lg:w-36 h-1 sm:h-1.5 bg-amber-400 rounded-full mt-1 ml-auto transform -rotate-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Curved Wave Divider with Gold Border Line */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
            <svg
              className="relative block w-full h-8 sm:h-12 lg:h-16"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C380,45 1060,45 1440,0 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,0 C380,45 1060,45 1440,0"
                stroke="#f59e0b"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Content Cards Grid: Left = Lions Code of Ethics, Right = Lions International Pledge */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            
            {/* =================================================================== */}
            {/* CARD 1: LIONS CODE OF ETHICS                                        */}
            {/* =================================================================== */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-200/90 flex flex-col justify-between">
              <div>
                {/* Scale Icon inside deep navy circle */}
                <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#092247] flex items-center justify-center shadow-md mb-4 shrink-0">
                  <Scale className="w-6 h-6 sm:w-7 sm:h-7 text-[#f59e0b]" />
                </div>

                <div className="w-10 h-1 bg-amber-400 rounded-full mb-3" />

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#092247]">
                  Lions Code of Ethics
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-sans mt-1 mb-5 sm:mb-6">
                  As a Lion, I will always strive to:
                </p>

                {/* DESKTOP VIEW: Full text with badges (matching desktop reference) */}
                <div className="hidden md:flex flex-col gap-2.5">
                  {ETHICS_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#f8fafc] hover:bg-sky-50/50 border border-slate-200/80 rounded-xl p-3 sm:p-3.5 flex items-start gap-3 transition-colors"
                    >
                      <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-sky-100/80 text-[#092247] font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 mt-0.5">
                        {item.id}
                      </span>
                      <p className="text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                        {item.fullText}
                      </p>
                    </div>
                  ))}
                </div>

                {/* MOBILE VIEW: Headings only with click-to-expand accordion (as requested) */}
                <div className="flex md:hidden flex-col gap-2">
                  {ETHICS_ITEMS.map((item) => {
                    const isExpanded = !!expandedItems[item.id];
                    return (
                      <div
                        key={item.id}
                        className="bg-[#f8fafc] border border-slate-200/80 rounded-xl overflow-hidden transition-all shadow-2xs"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className="w-full text-left p-3 flex items-center justify-between gap-2.5 hover:bg-sky-50/60 cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1">
                            <span className="w-6 h-6 rounded-full bg-sky-100 text-[#092247] font-bold text-xs flex items-center justify-center shrink-0">
                              {item.id}
                            </span>
                            <span className="text-slate-800 font-sans text-xs font-semibold leading-snug">
                              {item.shortTitle}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0 text-amber-600 text-[11px] font-bold ml-1">
                            <span>{isExpanded ? 'See less' : 'See more'}</span>
                            {isExpanded ? (
                              <ChevronDown className="w-3.5 h-3.5 text-amber-500" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-amber-500" />
                            )}
                          </div>
                        </button>

                        {/* Collapsible Full Text Content */}
                        {isExpanded && (
                          <div className="px-3 pb-3 pt-2 border-t border-slate-100 bg-sky-50/40">
                            <p className="text-slate-700 font-sans text-xs leading-relaxed">
                              {item.fullText}
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              className="text-[11px] font-bold text-amber-600 hover:text-amber-700 mt-2.5 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>See less</span>
                              <ChevronDown className="w-3 h-3 rotate-180" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5">
                {/* Desktop Trigger */}
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#092247] hover:bg-[#071935] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer active:scale-98"
                >
                  <span>Read Full Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Mobile Toggle All */}
                <button
                  type="button"
                  onClick={toggleAllMobile}
                  className="md:hidden w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#092247] hover:bg-[#071935] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer active:scale-98"
                >
                  <span>{areAllExpanded ? 'Collapse All Items' : 'Read Full Code'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* =================================================================== */}
            {/* CARD 2: LIONS INTERNATIONAL PLEDGE                                  */}
            {/* =================================================================== */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm border border-slate-200/90 flex flex-col justify-between">
              <div>
                {/* HandHeart Icon inside deep navy circle */}
                <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#092247] flex items-center justify-center shadow-md mb-4 shrink-0">
                  <HandHeart className="w-6 h-6 sm:w-7 sm:h-7 text-[#f59e0b]" />
                </div>

                <div className="w-10 h-1 bg-amber-400 rounded-full mb-3" />

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#092247] leading-tight">
                  Lions International<br />Pledge
                </h3>
              </div>

              {/* Light Blue Quotation Card */}
              <div className="bg-[#f0f6ff]/80 border border-sky-100 rounded-2xl sm:rounded-3xl p-6 sm:p-10 relative flex flex-col items-center justify-center text-center mt-6 flex-1 shadow-2xs">
                {/* Top-Left Opening Quote */}
                <span className="absolute top-3 left-4 sm:top-5 sm:left-6 text-amber-400 font-serif text-5xl sm:text-6xl font-black leading-none select-none opacity-90">
                  “
                </span>

                {/* Stanza 1 */}
                <p className="font-serif text-slate-800 text-sm sm:text-base md:text-lg leading-relaxed max-w-md pt-4">
                  I Pledge allegiance to my country and to the cause of peace throughout the world. I believe in the principles of Lionism as contained in the code of ethics.
                </p>

                {/* Golden Line Divider */}
                <div className="w-16 sm:w-20 h-0.5 bg-amber-400 rounded-full my-5 sm:my-6" />

                {/* Stanza 2 */}
                <p className="font-serif font-semibold text-slate-900 text-sm sm:text-base md:text-lg leading-relaxed max-w-md">
                  I am proud to be a Lion, dedicated to the service of others.
                </p>

                {/* Bottom-Right Closing Quote */}
                <span className="absolute bottom-18 right-4 sm:bottom-20 sm:right-6 text-amber-400 font-serif text-5xl sm:text-6xl font-black leading-none select-none opacity-90">
                  ”
                </span>

                {/* Lions Emblem & WE SERVE at bottom */}
                <div className="mt-8 flex flex-col items-center">
                  <img
                    src="images/Logo-LCI-Transparant.png"
                    alt="Lions International Emblem"
                    className="w-11 h-11 sm:w-13 sm:h-13 object-contain filter drop-shadow-md mb-2"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
                    }}
                  />
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
                    <span className="text-[11px] sm:text-xs font-bold text-[#092247] tracking-widest uppercase font-serif">
                      WE SERVE
                    </span>
                    <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PURPOSE OF LIONS INTERNATIONAL & REDEDICATION PLEDGE SECTION          */}
      {/* ========================================================================= */}
      <section id="purpose-lions-international" className="w-full border-t border-slate-200/80">
        {/* Curved Hero Header Banner: Purpose of Lions International */}
        <div className="relative bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden text-white">
          {/* Lions International Emblem Watermark on right */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-2/5 lg:w-1/3 pointer-events-none overflow-hidden flex items-center justify-end pr-4 sm:pr-10">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Emblem"
              className="h-4/5 sm:h-[90%] object-contain opacity-25 filter drop-shadow-2xl"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-row items-center justify-between gap-4 sm:gap-8">
              {/* Left Column: Title + Subtitle */}
              <div className="max-w-2xl">
                {/* Main Headline: Purpose of Lions International */}
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight leading-tight">
                  <span className="text-white">Purpose of </span>
                  <span className="text-[#f59e0b]">Lions International</span>
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans mt-2.5 sm:mt-3 leading-relaxed max-w-2xl">
                  To organise, charter and supervise service clubs to be known as Lions Clubs.
                </p>
              </div>

              {/* Right Column: Golden Script 'We Serve' */}
              <div className="shrink-0 flex flex-col items-end self-center pt-2 md:pt-0 relative z-10">
                <div className="text-right transform -rotate-6">
                  <span className="font-['Caveat',cursive] text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-300 leading-tight block drop-shadow-md tracking-wide">
                    We Serve
                  </span>
                  <div className="w-20 sm:w-32 lg:w-36 h-1 sm:h-1.5 bg-amber-400 rounded-full mt-1 ml-auto transform -rotate-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Curved Wave Divider with Gold Border Line */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
            <svg
              className="relative block w-full h-8 sm:h-12 lg:h-16"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C380,45 1060,45 1440,0 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,0 C380,45 1060,45 1440,0"
                stroke="#f59e0b"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8">
          
          {/* =================================================================== */}
          {/* 8 PURPOSE CARDS: DESKTOP 4x2 GRID                                   */}
          {/* =================================================================== */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {PURPOSE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200/90 flex flex-col justify-start hover:shadow-md transition-shadow"
              >
                {/* Card Top: Number badge + Navy/Gold circular icon badge */}
                <div className="flex items-center gap-3 mb-4 sm:mb-5">
                  <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
                    {item.id}
                  </span>
                  <div className="w-11 h-11 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                    {renderPurposeIcon(item.iconName)}
                  </div>
                </div>

                {/* Card Text */}
                <p className="text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                  {item.fullText}
                </p>
              </div>
            ))}
          </div>

          {/* =================================================================== */}
          {/* 8 PURPOSE CARDS: MOBILE ACCORDION / CLICK TO EXPAND                 */}
          {/* =================================================================== */}
          <div className="flex md:hidden flex-col gap-2.5">
            {PURPOSE_ITEMS.map((item) => {
              const isExpanded = !!expandedPurposes[item.id];
              const isLongText = item.fullText.length > 90;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => togglePurpose(item.id)}
                    className="w-full text-left p-3.5 flex items-center justify-between gap-3 hover:bg-sky-50/50 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      {/* Number badge */}
                      <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-xs shrink-0">
                        {item.id}
                      </span>
                      {/* Navy/Gold Icon badge */}
                      <div className="w-9 h-9 rounded-full bg-[#092247] border border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                        {renderPurposeIcon(item.iconName)}
                      </div>
                      {/* Preview Text */}
                      <p className="text-slate-800 font-sans text-xs font-medium leading-snug line-clamp-2">
                        {isExpanded ? item.fullText : (isLongText ? `${item.fullText.substring(0, 85)}...` : item.fullText)}
                      </p>
                    </div>

                    {/* Chevron Indicator */}
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-amber-500 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {/* Expanded Content with See More/Less */}
                  {isExpanded && isLongText && (
                    <div className="px-4 pb-3.5 pt-1 border-t border-slate-100 bg-sky-50/30">
                      <p className="text-slate-700 font-sans text-xs leading-relaxed">
                        {item.fullText}
                      </p>
                      <button
                        type="button"
                        onClick={() => togglePurpose(item.id)}
                        className="text-[11px] font-semibold text-amber-600 hover:text-amber-700 mt-2 inline-block cursor-pointer"
                      >
                        Show less
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Mobile Toggle All Purposes */}
            <button
              type="button"
              onClick={toggleAllPurposesMobile}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#092247] hover:bg-[#071935] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer active:scale-98"
            >
              <span>{areAllPurposesExpanded ? 'Collapse All Items' : 'Expand All Details'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* =================================================================== */}
          {/* REDEDICATION PLEDGE CARD (Full Width Deep Navy Card)                */}
          {/* =================================================================== */}
          <div className="mt-10 sm:mt-14 max-w-6xl mx-auto rounded-3xl bg-[#092247] p-6 sm:p-10 lg:p-12 shadow-xl border border-sky-900/60 relative overflow-hidden text-white">
            {/* Subtle etched Lions International Emblem watermark on left */}
            <div className="absolute left-0 top-0 bottom-0 w-1/3 sm:w-1/4 pointer-events-none overflow-hidden flex items-center justify-start pl-3 sm:pl-6 opacity-20">
              <img
                src="images/Logo-LCI-Transparant.png"
                alt="Lions International Emblem Watermark"
                className="h-3/4 object-contain filter drop-shadow-xl"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
                }}
              />
            </div>

            {/* Content Flex Container */}
            <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 lg:gap-8">
              {/* Large Gold Quotation Mark */}
              <span className="text-amber-400 font-serif text-5xl sm:text-6xl lg:text-7xl font-black leading-none shrink-0 select-none">
                “
              </span>

              {/* Vertical Gold Divider Line (Desktop) */}
              <div className="w-0.5 bg-amber-400 self-stretch my-1 rounded-full hidden sm:block shrink-0 opacity-80" />

              {/* Title & Body */}
              <div className="flex-1">
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-amber-400 mb-3">
                  <span className="text-amber-400">Rededication </span>
                  <span className="text-white">Pledge</span>
                </h3>

                <p className="text-slate-100 font-sans text-xs sm:text-sm md:text-base leading-relaxed max-w-4xl">
                  Recognising the debt we owe to the vision and leadership of the founders of Lionism at the International level as well at Club level, I (Name) hereby affirm my dedication to the high principles of our organisation as reflected in our code of Ethics and Objects and pledge myself to meet with renewed vigour, the challenge to serve wherever the need may be arise.
                </p>
              </div>
            </div>
          </div>

          {/* Centered Lions Emblem & WE SERVE at the bottom */}
          <div className="mt-8 sm:mt-10 flex flex-col items-center justify-center">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Emblem"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain filter drop-shadow-md mb-2"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
            <div className="flex items-center justify-center gap-2.5">
              <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
              <span className="text-xs sm:text-sm font-bold text-[#092247] tracking-widest uppercase font-serif">
                WE SERVE
              </span>
              <span className="w-8 sm:w-12 h-0.5 bg-amber-400 rounded-full" />
            </div>
          </div>

          {/* Bottom Curved Wave Accent */}
          <div className="relative mt-8 sm:mt-12 overflow-hidden leading-none pointer-events-none">
            <svg
              className="relative block w-full h-8 sm:h-12"
              viewBox="0 0 1440 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,20 C400,40 1040,0 1440,20"
                stroke="#f59e0b"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OUR MOTTO & SLOGAN SECTION                                             */}
      {/* ========================================================================= */}
      <section id="motto-slogan" className="w-full border-t border-slate-200/80">
        {/* Curved Hero Header Banner: Our Motto & Slogan */}
        <div className="relative bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] pt-8 sm:pt-10 pb-10 sm:pb-14 overflow-hidden text-white">
          {/* Lions International Emblem Watermark on right */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 sm:w-2/5 lg:w-1/3 pointer-events-none overflow-hidden flex items-center justify-end pr-4 sm:pr-10">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Emblem"
              className="h-4/5 sm:h-[90%] object-contain opacity-25 filter drop-shadow-2xl"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-row items-center justify-between gap-4 sm:gap-8">
              {/* Left Column: Eyebrow + Main Title + Subtitle */}
              <div className="max-w-2xl">
                {/* Eyebrow: — MOTTO & SLOGAN */}
                <div className="flex items-center gap-2 mb-2 sm:mb-3">
                  <span className="w-6 sm:w-8 h-1 bg-amber-400 rounded-full inline-block" />
                  <span className="text-xs sm:text-sm font-bold tracking-widest text-amber-400 uppercase">
                    MOTTO &amp; SLOGAN
                  </span>
                </div>

                {/* Main Headline: Our Motto & Slogan */}
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight leading-tight">
                  <span className="text-white">Our </span>
                  <span className="text-[#f59e0b]">Motto &amp; Slogan</span>
                </h2>

                {/* Subtitle */}
                <p className="text-xs sm:text-sm md:text-base text-slate-200 font-sans mt-2.5 sm:mt-3 leading-relaxed max-w-2xl">
                  Guiding us with purpose, inspiring us with values — the words that define our commitment to a better tomorrow.
                </p>
              </div>

              {/* Right Column: Golden Script 'We Serve' */}
              <div className="shrink-0 flex flex-col items-end self-center pt-2 md:pt-0 relative z-10">
                <div className="text-right transform -rotate-6">
                  <span className="font-['Caveat',cursive] text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-300 leading-tight block drop-shadow-md tracking-wide">
                    We Serve
                  </span>
                  <div className="w-20 sm:w-32 lg:w-36 h-1 sm:h-1.5 bg-amber-400 rounded-full mt-1 ml-auto transform -rotate-2" />
                </div>
              </div>
            </div>
          </div>

          {/* Curved Wave Divider with Gold Border Line */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
            <svg
              className="relative block w-full h-8 sm:h-12 lg:h-16"
              viewBox="0 0 1440 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C380,45 1060,45 1440,0 L1440,60 L0,60 Z"
                fill="#f8fafc"
              />
              <path
                d="M0,0 C380,45 1060,45 1440,0"
                stroke="#f59e0b"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            
            {/* CARD 1: MOTTO */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                    <Target className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-0.5 bg-amber-400 rounded-full" />
                      <span className="text-xs font-bold tracking-widest text-slate-500 uppercase">
                        MOTTO
                      </span>
                    </div>
                    <h3 className="font-serif italic font-bold text-2xl sm:text-3xl text-[#092247] mt-0.5">
                      “We Serve”
                    </h3>
                  </div>
                </div>

                <p className="text-slate-700 font-sans text-xs sm:text-sm md:text-[14.5px] leading-relaxed pt-2">
                  A simple yet powerful phrase that reflects the selfless service and dedication of every Lions member around the world.
                </p>
              </div>
            </div>

            {/* CARD 2: SLOGAN */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                    <FileText className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-0.5 bg-amber-400 rounded-full" />
                      <span className="text-xs font-bold tracking-widest text-slate-500 uppercase">
                        SLOGAN
                      </span>
                    </div>
                    <h3 className="font-serif italic font-bold text-xl sm:text-2xl lg:text-[26px] text-[#092247] mt-0.5 leading-tight">
                      “Liberty, Intelligence, Our Nation’s Safety”
                    </h3>
                  </div>
                </div>

                <p className="text-slate-700 font-sans text-xs sm:text-sm md:text-[14.5px] leading-relaxed pt-2">
                  The slogan represents our commitment to freedom, wisdom and the safety of our nation.
                </p>
              </div>
            </div>

            {/* CARD 3: THE MEANING */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                    <Lightbulb className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#092247] uppercase tracking-wide">
                      THE MEANING
                    </h3>
                  </div>
                </div>

                {/* DESKTOP: Full text */}
                <div className="hidden sm:block text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed space-y-3">
                  <p>
                    The word ‘LIONS’ consists of 5 letters in which ‘L’ stands for Liberty, ‘I’ for Intelligence, ‘O’ for our, ‘N’ for Nation’s and ‘S’ for Safety. Besides the above letter L not only stands for LIBERTY but also for LOVE, LOYALTY, LIFE, LABOUR and LION.
                  </p>
                  <p>
                    It is pertinent to note that the emphasis is mainly laid on Intelligence for the reason that Lions intelligently observe the problems facing the society, intelligently tackle the problems and as such Intelligence is essential for successful completion of Lions project.
                  </p>
                </div>

                {/* MOBILE: Collapsible / See more */}
                <div className="block sm:hidden text-slate-700 font-sans text-xs leading-relaxed">
                  <p>
                    The word ‘LIONS’ consists of 5 letters in which ‘L’ stands for Liberty, ‘I’ for Intelligence, ‘O’ for our, ‘N’ for Nation’s and ‘S’ for Safety.
                  </p>
                  {mottoExpanded.meaning && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-2 animate-in fade-in duration-150">
                      <p>
                        Besides the above letter L not only stands for LIBERTY but also for LOVE, LOYALTY, LIFE, LABOUR and LION.
                      </p>
                      <p>
                        It is pertinent to note that the emphasis is mainly laid on Intelligence for the reason that Lions intelligently observe the problems facing the society, intelligently tackle the problems and as such Intelligence is essential for successful completion of Lions project.
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleMottoSection('meaning')}
                    className="text-xs font-semibold text-amber-600 hover:text-amber-700 mt-2 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{mottoExpanded.meaning ? 'Show less' : 'See more...'}</span>
                    {mottoExpanded.meaning ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* CARD 4: HISTORY & PURPOSE */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/90 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                    <Handshake className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#092247] uppercase tracking-wide">
                      HISTORY &amp; PURPOSE
                    </h3>
                  </div>
                </div>

                {/* DESKTOP: Full text */}
                <div className="hidden sm:block text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed space-y-3">
                  <p>
                    After the first International Convention which was held in October, 1917 at Dallas, Texas, and consideration was given to the adoption of an official emblem for the International Association of Lions Clubs in 1919.
                  </p>
                  <p>
                    The final design is the letter L between two lions profiles, with the words Lions International was approved by the International Board and become the official emblem on Dec. 31, 1921. The Lions emblem was designed by Maurice Bank of St. Barbara, California.
                  </p>
                </div>

                {/* MOBILE: Collapsible / See more */}
                <div className="block sm:hidden text-slate-700 font-sans text-xs leading-relaxed">
                  <p>
                    After the first International Convention which was held in October, 1917 at Dallas, Texas, and consideration was given to the adoption of an official emblem for the International Association of Lions Clubs in 1919.
                  </p>
                  {mottoExpanded.history && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-2 animate-in fade-in duration-150">
                      <p>
                        The final design is the letter L between two lions profiles, with the words Lions International was approved by the International Board and become the official emblem on Dec. 31, 1921. The Lions emblem was designed by Maurice Bank of St. Barbara, California.
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleMottoSection('history')}
                    className="text-xs font-semibold text-amber-600 hover:text-amber-700 mt-2 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{mottoExpanded.history ? 'Show less' : 'See more...'}</span>
                    {mottoExpanded.history ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* CARD 5: AS A LION... (Full Width Card) */}
            <div className="col-span-1 lg:col-span-2 bg-[#f0f6ff]/70 border border-sky-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm">
              <div className="flex items-center gap-4 mb-5 sm:mb-6">
                <div className="w-12 h-12 rounded-full bg-[#092247] border-2 border-amber-400/80 flex items-center justify-center shadow-xs shrink-0">
                  <Users className="w-6 h-6 text-amber-400" />
                </div>
                <div className="w-0.5 h-8 bg-amber-400 rounded-full hidden sm:block" />
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#092247] tracking-wide">
                  AS A LION...
                </h3>
              </div>

              {/* DESKTOP: 2 Columns of 4 Points Each */}
              <div className="hidden md:grid grid-cols-2 gap-x-10 gap-y-3">
                <div className="space-y-3">
                  {LION_OBLIGATIONS.slice(0, 4).map((obligation, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <p className="text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                        {obligation}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {LION_OBLIGATIONS.slice(4).map((obligation, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <p className="text-slate-700 font-sans text-xs sm:text-[13.5px] leading-relaxed">
                        {obligation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MOBILE: Shows 4 Points by default with 'See more' to reveal all 8 */}
              <div className="block md:hidden space-y-2.5">
                {(mottoExpanded.obligations ? LION_OBLIGATIONS : LION_OBLIGATIONS.slice(0, 4)).map((obligation, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                    <p className="text-slate-700 font-sans text-xs leading-relaxed">
                      {obligation}
                    </p>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => toggleMottoSection('obligations')}
                  className="w-full mt-3 py-2 px-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#092247] hover:bg-sky-50 flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <span>
                    {mottoExpanded.obligations ? 'Show less' : 'See more (4 more points) ↓'}
                  </span>
                </button>
              </div>
            </div>

          </div>

          {/* Desktop Centered Signoff: —— TOGETHER [Emblem] WE SERVE —— */}
          <div className="hidden md:flex mt-12 sm:mt-16 items-center justify-center gap-3 sm:gap-4">
            <span className="w-12 sm:w-20 h-0.5 bg-amber-400 rounded-full" />
            <span className="font-serif font-bold text-xs sm:text-sm text-[#092247] tracking-widest uppercase">
              TOGETHER
            </span>
            <img
              src="images/Logo-LCI-Transparant.png"
              alt="Lions International Emblem"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain filter drop-shadow-md mx-1 sm:mx-2"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
              }}
            />
            <span className="font-serif font-bold text-xs sm:text-sm text-[#092247] tracking-widest uppercase">
              WE SERVE
            </span>
            <span className="w-12 sm:w-20 h-0.5 bg-amber-400 rounded-full" />
          </div>

          {/* Desktop Bottom Curved Wave Accent */}
          <div className="hidden md:block relative mt-8 sm:mt-12 overflow-hidden leading-none pointer-events-none">
            <svg
              className="relative block w-full h-8 sm:h-12"
              viewBox="0 0 1440 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M0,20 C400,40 1040,0 1440,20"
                stroke="#f59e0b"
                strokeWidth="2.5"
                fill="none"
              />
            </svg>
          </div>

          {/* Mobile Bottom Wave Banner (matching mobile screenshot) */}
          <div className="block md:hidden mt-10 -mx-4 sm:-mx-6 -mb-8">
            <div className="relative overflow-hidden leading-none pointer-events-none">
              <svg
                className="relative block w-full h-8"
                viewBox="0 0 1440 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 C400,35 1040,35 1440,0 L1440,40 L0,40 Z"
                  fill="#092247"
                />
                <path
                  d="M0,0 C400,35 1040,35 1440,0"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            </div>
            <div className="bg-[#092247] pt-2 pb-7 px-4 text-center flex flex-col items-center justify-center">
              <img
                src="images/Logo-LCI-Transparant.png"
                alt="Lions Emblem"
                className="w-10 h-10 object-contain filter drop-shadow-md mb-2"
                onError={(e) => {
                  e.currentTarget.src = '/images/Logo-LCI-Transparant.png';
                }}
              />
              <p className="font-serif font-bold text-xs tracking-widest text-white uppercase">
                TOGETHER WE SERVE
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. MODAL: READ FULL CODE OF ETHICS                                        */}
      {/* ========================================================================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#061733] via-[#0b244d] to-[#081b3b] p-5 sm:p-6 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl text-white">
                    Lions Code of Ethics
                  </h3>
                  <p className="text-xs text-slate-300">
                    As a Lion, I will always strive to:
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-3.5 divide-y divide-slate-100">
              {ETHICS_ITEMS.map((item) => (
                <div key={item.id} className="pt-3.5 first:pt-0 flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-sky-100 text-[#092247] font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {item.id}
                  </span>
                  <p className="text-slate-700 font-sans text-xs sm:text-sm leading-relaxed">
                    {item.fullText}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#092247] hover:bg-[#071935] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
