import React from 'react';
import { 
  Heart, Users, CheckCircle2, Shield, HeartHandshake, Handshake, ShieldCheck, Feather,
  Activity, GraduationCap, Trees, HandHeart, ArrowRight,
  Sparkles, ChevronRight, ChevronLeft, Calendar, MapPin, Award, Quote,
  ChevronDown, ChevronUp
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { LionsEmblem } from '../common/LionsEmblem';
import { HeroStatsBar } from './HeroStatsBar';
import { HeroNoticeBar } from './HeroNoticeBar';
import { PeacePrayerSection } from './PeacePrayerSection';
import { ActivitiesImpactSection } from './ActivitiesImpactSection';
import { DistrictGoalsActivitiesSection } from './DistrictGoalsActivitiesSection';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenClub: (clubSlug: string) => void;
  onOpenProject: (projectSlug: string) => void;
  onOpenLeader: (leaderId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenProject,
}) => {
  const { district } = useData();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[560px] lg:min-h-[600px] bg-[#07152b] text-white flex flex-col justify-between overflow-hidden">
        {/* Background Image Overlay with deep navy tint */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=2000&q=80"
            alt="Lions District 322C4 in Service"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-luminosity scale-105 transform hover:scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07152b] via-[#07152b]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07152b] via-transparent to-black/40" />
        </div>

        {/* Notice Marquee Bar Directly Below Nav Bar (Only in Main Home Page Hero Section) */}
        <HeroNoticeBar onNavigate={onNavigate} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-5 sm:pt-14 sm:pb-6 lg:pt-16 lg:pb-6 w-full">
          <div className="max-w-3xl space-y-5">
            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight text-white leading-tight">
                Empowering Communities Through <span className="text-[#f59e0b]">Selfless Service</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed pt-1">
                Uniting {district.totalClubs} vibrant clubs and {district.totalMembers}+ dedicated Lions volunteers across southern Odisha. Leading transformative humanitarian missions in vision health, diabetes, youth education, and disaster relief.
              </p>
            </div>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/heritage-foundation')}
                className="px-6 py-3 text-xs sm:text-sm font-bold text-[#07152b] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-all shadow-lg hover:shadow-xl cursor-pointer flex items-center gap-2 group"
              >
                <span>Heritage & Foundation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/clubs')}
                className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-md transition-all backdrop-blur-xs cursor-pointer"
              >
                Explore Clubs
              </button>
            </div>

            {/* Impact Stats Counter Bar (20px gap after buttons) */}
            <div className="mt-[20px]">
              <HeroStatsBar />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT DISTRICT 322C4 & DISTRICT GOVERNOR'S CREED */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[#b45309] text-xs font-bold uppercase tracking-wider">
                <Quote className="w-3.5 h-3.5" />
                <span>District Governor&apos;s Communiqué</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif leading-tight">
                Message from District Governor (2026–27)
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif">
                Dear Fellow Lions, Leos and Lion Leaders, it gives me immense pride and joy to extend my warmest greetings through the publication of our District Directory for the Lions Service Year 2026–2027.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                This directory is more than a compilation of names and contact details: it is a symbol of our unity, commitment, and collective strength. It reflects the vibrant network of dedicated Lions who have pledged themselves to the noble mission of serving humanity.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/heritage-foundation')}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0b1e3b] hover:text-[#f59e0b] transition-colors cursor-pointer group"
                >
                  <span>Explore Heritage & Foundation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-2xl bg-[#0b1e3b] text-white border border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7">
                {/* Background decorative watermark */}
                <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
                  <img
                    src="images/Logo-LCI-Transparant.png"
                    alt=""
                    className="w-64 h-64 object-contain brightness-200"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                  {/* Portrait - Large half body framing head to waist */}
                  <div className="sm:col-span-5 flex flex-col items-center">
                    <div className="relative w-full aspect-[3/4] max-w-[250px] sm:max-w-none rounded-xl overflow-hidden border-2 border-[#f59e0b]/80 shadow-lg bg-slate-900">
                      <img
                        src="images/image.png"
                        alt="Lion Aswini Kumar Dash - District Governor 2026-2027"
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                    </div>
                  </div>

                  {/* Header info & Quote */}
                  <div className="sm:col-span-7 space-y-3 text-center sm:text-left">
                    <div>
                      <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-[10px] font-bold text-[#fbbf24] uppercase tracking-wider mb-1">
                        Annual Theme: &ldquo;Join Hands, Serve Hearts&rdquo;
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold font-serif text-white tracking-tight">
                        Lion Aswini Kumar Dash
                      </h3>
                      <p className="text-xs font-semibold text-[#fbbf24] mt-0.5">
                        District Governor & District Chairman
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Lions District 322C4 (Term 2026–2027)
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/15 space-y-2">
                      <div className="flex items-center gap-1.5 text-[#fbbf24] justify-center sm:justify-start">
                        <Quote className="w-3.5 h-3.5 rotate-180" />
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                          Chairman&apos;s Guiding Creed
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm italic text-slate-100 leading-relaxed font-serif">
                        &ldquo;True service begins with compassion and grows through teamwork. When we join hands and serve hearts, every endeavor has the power to transform lives, strengthen communities, and inspire enduring hope. Let us work together with purpose, passion, and unity to leave a lasting legacy for generations to come.&rdquo;
                      </p>
                      <div className="flex items-center justify-between pt-0.5">
                        <span className="text-[10px] font-semibold tracking-wider text-amber-200/80 uppercase">
                          &ldquo;We Serve&rdquo;
                        </span>
                        <p className="text-[11px] text-[#fbbf24] font-semibold text-right">
                          — Lion Aswini Kumar Dash, District Governor (2026–27)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTRICT GOVERNOR'S THEME (Exact layout matching design mockup for desktop & mobile) */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-[#edf5fc] via-[#f7faff] to-[#edf4fc] relative overflow-hidden border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Row: Theme Logo + Title & Subtitle */}
          {/* Mobile View Header */}
          <div className="block lg:hidden mb-8 text-center sm:text-left">
            <div className="flex justify-center mb-6">
              <div className="w-48 h-48 sm:w-56 sm:h-56 relative transition-transform duration-300 hover:scale-105">
                <img
                  src="images/joinlogo.png"
                  alt="District Governor's Theme - Join Hands, Serve Hearts"
                  className="w-full h-full object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = '/images/joinlogo.png';
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-start gap-2.5 mb-2 sm:mb-3">
              <span className="w-8 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
              <span className="text-xs sm:text-sm font-serif italic text-slate-800 font-medium tracking-wide">
                District Governor&apos;s Theme
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#0a2540] font-serif tracking-tight leading-[1.08] mb-3 uppercase">
              JOIN HANDS,<br />
              SERVE HEARTS
            </h2>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
              My theme this year as District Governor 322 C4 is &ldquo;Join Hands, Serve Hearts&rdquo; &mdash; a simple yet powerful theme that reflects the true spirit of Lionism.
            </p>
          </div>

          {/* Desktop View Header: 2 Columns */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-center mb-12">
            {/* Left: Round Logo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-72 h-72 xl:w-80 xl:h-80 relative transition-transform duration-300 hover:scale-[1.03]">
                <img
                  src="images/joinlogo.png"
                  alt="District Governor's Theme - Join Hands, Serve Hearts"
                  className="w-full h-full object-contain drop-shadow-xl"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = '/images/joinlogo.png';
                  }}
                />
              </div>
            </div>

            {/* Right: Title & Subtitle */}
            <div className="lg:col-span-7 text-left">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
                <span className="text-base lg:text-lg font-serif italic text-slate-800 font-medium tracking-wide">
                  District Governor&apos;s Theme
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl xl:text-6xl font-black text-[#0a2540] font-serif tracking-tight leading-[1.08] mb-5 uppercase">
                JOIN HANDS,<br />
                SERVE HEARTS
              </h2>

              <p className="text-base lg:text-lg text-slate-700 leading-relaxed font-normal max-w-2xl">
                My theme this year as District Governor 322 C4 is &ldquo;Join Hands, Serve Hearts&rdquo; &mdash; a simple yet powerful theme that reflects the true spirit of Lionism.
              </p>
            </div>
          </div>

          {/* Middle Two Cards: Join Hands & Serve Hearts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 mb-8 lg:mb-10">
            {/* Card 1: Join Hands */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-blue-100/90 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4 sm:gap-5">
              <div className="w-13 h-13 sm:w-15 sm:h-15 lg:w-16 lg:h-16 rounded-full bg-[#0a2540] flex items-center justify-center text-white shrink-0 shadow-xs">
                <Handshake className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#0a2540] mb-2">
                  Join Hands
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  It symbolizes unity, teamwork, friendship, and collaboration. When Lions, Leos, volunteers, and the community come together, we can achieve far greater results than any individual working alone.
                </p>
              </div>
            </div>

            {/* Card 2: Serve Hearts */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-blue-100/90 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4 sm:gap-5">
              <div className="w-13 h-13 sm:w-15 sm:h-15 lg:w-16 lg:h-16 rounded-full bg-[#0a2540] flex items-center justify-center text-white shrink-0 shadow-xs">
                <Heart className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#0a2540] mb-2">
                  Serve Hearts
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  True service is not just about providing help; it is about touching lives with compassion, kindness, empathy, and love. Every service activity should bring hope, dignity, and happiness to those in need.
                </p>
              </div>
            </div>
          </div>

          {/* Overall Message Card */}
          <div className="bg-[#edf5fd] rounded-2xl p-6 sm:p-7 border border-blue-200/70 shadow-xs mb-10 lg:mb-12 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-6">
              {/* Heading with Quote Mark */}
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0a2540] leading-none select-none">
                  &ldquo;
                </span>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold font-serif text-[#0a2540] tracking-tight whitespace-nowrap">
                  Overall Message
                </h3>
              </div>

              {/* Vertical Divider on desktop */}
              <div className="hidden md:block h-12 w-px bg-blue-200/80 shrink-0 mx-2" />

              {/* Quote Content */}
              <div className="flex-1">
                <p className="text-sm sm:text-base lg:text-lg font-serif italic font-medium text-[#0a2540] leading-relaxed">
                  &ldquo;When we join our hands in unity, we have the power to serve hearts with compassion and create lasting change in our communities.&rdquo;
                </p>
              </div>

              {/* Closing Quote Mark */}
              <div className="self-end md:self-center shrink-0">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-[#0a2540] leading-none select-none opacity-80">
                  &rdquo;
                </span>
              </div>
            </div>
          </div>

          {/* Our Commitments Section */}
          <div className="mb-2 lg:mb-6">
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
              <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#0a2540]">
                Our Commitments
              </h3>
            </div>

            {/* Desktop: 5-Column Grid with Vertical Dividers */}
            <div className="hidden md:grid md:grid-cols-5 divide-x divide-slate-200/90 py-2 mb-8">
              {[
                {
                  icon: <Users className="w-6 h-6 sm:w-7 sm:h-7" />,
                  text: 'Work together as one team',
                },
                {
                  icon: <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7" />,
                  text: 'Put service above self',
                },
                {
                  icon: <Feather className="w-6 h-6 sm:w-7 sm:h-7" />,
                  text: 'Lead with compassion and integrity',
                },
                {
                  icon: <MapPin className="w-6 h-6 sm:w-7 sm:h-7" />,
                  text: 'Reach every corner of society with meaningful and impactful service',
                },
                {
                  icon: <Users className="w-6 h-6 sm:w-7 sm:h-7" />,
                  text: 'Build stronger clubs through fellowship and collaboration',
                },
              ].map((item, idx) => (
                <div key={idx} className="px-3 lg:px-4 text-center flex flex-col items-center">
                  <div className="w-13 h-13 lg:w-14 lg:h-14 rounded-full bg-[#0a2540] text-white flex items-center justify-center mb-3 shadow-xs transition-transform duration-200 hover:scale-110">
                    {item.icon}
                  </div>
                  <p className="text-xs lg:text-sm text-slate-800 font-medium leading-snug">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Mobile: Vertical List matching right side mockup */}
            <div className="block md:hidden space-y-3.5 mb-6">
              {[
                {
                  icon: <Users className="w-5 h-5" />,
                  text: 'Work together as one team',
                },
                {
                  icon: <ShieldCheck className="w-5 h-5" />,
                  text: 'Put service above self',
                },
                {
                  icon: <Feather className="w-5 h-5" />,
                  text: 'Lead with compassion and integrity',
                },
                {
                  icon: <MapPin className="w-5 h-5" />,
                  text: 'Reach every corner of society with meaningful and impactful service',
                },
                {
                  icon: <Users className="w-5 h-5" />,
                  text: 'Build stronger clubs through fellowship and collaboration',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3.5 p-2.5 rounded-xl bg-white/70 border border-blue-100/60 shadow-2xs">
                  <div className="w-10 h-10 rounded-full bg-[#0a2540] text-white flex items-center justify-center shrink-0 shadow-xs">
                    {item.icon}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 font-medium leading-snug">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop: Centered Closing Quote below the 5 columns */}
            <div className="hidden md:block text-center max-w-4xl mx-auto pt-4 pb-2">
              <p className="text-sm sm:text-base lg:text-lg font-serif italic text-slate-800 leading-relaxed">
                <span className="text-[#0a2540] text-xl font-serif font-black mr-1">&ldquo;</span>
                Let us join our hands beyond differences, serve every heart with love, and together build a stronger Lions family and a brighter, more compassionate world.
                <span className="text-[#0a2540] text-xl font-serif font-black ml-1">&rdquo;</span>
              </p>
            </div>

            {/* Mobile: Curved Navy Footer Banner with Gold Accent matching right side mockup */}
            <div className="block md:hidden mt-6 -mx-4 sm:-mx-6 relative bg-gradient-to-b from-[#0a2540] via-[#0b1e3b] to-[#061527] text-white px-5 py-7 rounded-t-3xl shadow-lg overflow-hidden text-center">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#e5a93c] to-transparent"></div>
              <p className="text-xs sm:text-sm font-serif italic text-amber-50/95 leading-relaxed max-w-xs mx-auto">
                &ldquo;Let us join our hands beyond differences, serve every heart with love, and together build a stronger Lions family and a brighter, more compassionate world.&rdquo;
              </p>
            </div>
          </div>

        </div>

        {/* Desktop Bottom Decorative Wave with Navy and Gold accents */}
        <div className="hidden md:block absolute bottom-0 right-0 left-0 h-6 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover object-bottom"
            preserveAspectRatio="none"
          >
            <path
              d="M0 24H1440V16C1200 4 960 20 720 10C480 0 240 18 0 24Z"
              fill="#0a2540"
              opacity="0.06"
            />
            <path
              d="M0 24H1440V20C1200 8 960 22 720 12C480 2 240 20 0 24Z"
              stroke="#e5a93c"
              strokeWidth="1.5"
              opacity="0.4"
            />
          </svg>
        </div>
      </section>

      {/* ACTIVITIES & IMPACT (Exact replica of mockup) */}
      <ActivitiesImpactSection onNavigate={onNavigate} />

      {/* 4. OUR PEACE PRAYER, THE LION'S EMBLEM & OUR VISION & MISSION */}
      <PeacePrayerSection onNavigate={onNavigate} />

      {/* 5. DISTRICT GOALS, CLUB EXTENSION & GROWTH & SIGNATURE PROJECTS */}
      <DistrictGoalsActivitiesSection onNavigate={onNavigate} onOpenProject={onOpenProject} />

      {/* 6. FINAL CALL TO ACTION (Lions Theme Warm Gold/Yellow with Navy Join Us button) */}
      <section className="py-12 bg-[#f59e0b] text-[#07152b] text-center shadow-inner relative overflow-hidden">
        {/* Subtle decorative background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#07152b_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#07152b] tracking-tight">
            Together, We Can Make a Difference
          </h2>
          <p className="text-[#07152b]/90 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-medium">
            Join hands with 1.4 million Lions worldwide. Dedicated volunteers, impactful projects, and lifelong fellowship await you.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/join-us')}
              className="px-8 py-3 text-xs sm:text-sm font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md transition-all shadow-lg hover:shadow-xl cursor-pointer hover:scale-105"
            >
              Join Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
