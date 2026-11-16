import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Compass, Quote, 
  Sparkles, Building2, Heart,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { LionsEmblem } from '../common/LionsEmblem';

interface ChairmanProfileSectionProps {
  onNavigate?: (path: string) => void;
  onOpenLeader?: (leaderId: string) => void;
}

export const ChairmanProfileSection: React.FC<ChairmanProfileSectionProps> = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const philosophyPillars = [
    {
      number: '01',
      title: 'Compassion & Heartfelt Service',
      summary: 'True service begins with compassion and grows through teamwork.',
      desc: 'Our guiding theme, "Join Hands, Serve Hearts", calls upon every Lion to lead with empathy. Every service project we undertake has the power to transform lives, restore human dignity, and inspire enduring hope across our communities.',
      icon: <Heart className="w-5 h-5 text-[#f59e0b]" />,
    },
    {
      number: '02',
      title: 'Meaningful Community Impact',
      summary: 'Sustainable, life-changing projects that solve real needs.',
      desc: 'Every club is encouraged to champion impactful service initiatives—from permanent vision centers and clean drinking water plants to rural healthcare, hunger relief, and environmental preservation throughout Odisha.',
      icon: <Building2 className="w-5 h-5 text-[#f59e0b]" />,
    },
    {
      number: '03',
      title: 'Youth Empowerment & Leadership',
      summary: 'Nurturing future leaders and dynamic Leo champions.',
      desc: 'Strengthening membership and investing in our youth ensures that the noble spirit of Lionism thrives for generations. We actively empower Leos and emerging leaders with skills, mentorship, and civic opportunities.',
      icon: <Compass className="w-5 h-5 text-[#f59e0b]" />,
    },
    {
      number: '04',
      title: 'LCIF Partnership & Fiduciary Trust',
      summary: 'Supporting global foundation grants and transparent stewardship.',
      desc: 'By actively supporting the Lions Clubs International Foundation (LCIF) and practicing strict transparency and audited accountability, our district remains a trusted beacon of impactful humanitarian excellence.',
      icon: <ShieldCheck className="w-5 h-5 text-[#f59e0b]" />,
    },
  ];

  // Auto slide every 10 seconds on mobile
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % philosophyPillars.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [philosophyPillars.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + philosophyPillars.length) % philosophyPillars.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % philosophyPillars.length);
  };

  return (
    <section className="py-16 lg:py-20 bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b1e3b]/5 border border-[#0b1e3b]/15 text-xs font-bold uppercase tracking-wider text-[#0b1e3b]">
            <Sparkles className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>Office of the District Governor & District Chairman</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-serif tracking-tight">
            Chairman & District Governor&apos;s Leadership Philosophy
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The core institutional values and humanitarian vision guiding Lions District 322C4 throughout the 2026–27 gubernatorial year.
          </p>
        </div>

        {/* Chairman Portrait & Guiding Philosophy Banner (Matching Home Page Section) */}
        <div className="relative rounded-2xl bg-[#0b1e3b] text-white border border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 lg:p-8">
          {/* Background decorative watermark */}
          <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
            <img
              src="images/Logo-LCI-Transparant.png"
              alt=""
              className="w-64 sm:w-80 h-64 sm:h-80 object-contain brightness-200"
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
                  &ldquo;True service begins with compassion and grows through teamwork. When we join hands and serve hearts, every endeavor has the power to transform lives, strengthen communities, and inspire enduring hope. Let us serve with purpose, passion, and unity to leave a lasting legacy for generations to come.&rdquo;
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

        {/* 4 Pillars of Leadership Philosophy */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold font-serif text-slate-900">
              Core Tenets of Leadership & Service Philosophy
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              The institutional principles directing policy, club empowerment, and field operations across Odisha.
            </p>
          </div>

          {/* MOBILE ONLY: Horizontal Slider with 10s auto-movement and left/right navigation */}
          <div className="block md:hidden">
            <div className="relative overflow-hidden rounded-xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {philosophyPillars.map((pillar) => (
                  <div key={pillar.number} className="w-full shrink-0 px-0.5">
                    <div className="relative p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between items-center text-center">
                      
                      {/* Left Arrow Icon inside Box */}
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-slate-50 active:bg-amber-100 text-slate-600 flex items-center justify-center shadow-xs border border-slate-200 active:scale-90 transition-all cursor-pointer"
                        aria-label="Previous Tenet"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      {/* Right Arrow Icon inside Box */}
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); handleNext(); }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-slate-50 active:bg-amber-100 text-slate-600 flex items-center justify-center shadow-xs border border-slate-200 active:scale-90 transition-all cursor-pointer"
                        aria-label="Next Tenet"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      <div className="space-y-3 text-center flex flex-col items-center w-full px-5">
                        <div className="flex items-center justify-center w-full relative">
                          <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100">
                            {pillar.icon}
                          </div>
                          <span className="text-xs font-black font-mono text-slate-300 absolute right-0">
                            {pillar.number}
                          </span>
                        </div>

                        <h4 className="text-lg font-bold text-slate-900 font-serif text-center">
                          {pillar.title}
                        </h4>

                        <p className="text-xs font-semibold text-[#d97706] text-center">
                          {pillar.summary}
                        </p>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center">
                          {pillar.desc}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 w-full px-5">
                        <span>District 322C4 Guideline</span>
                        <span className="font-semibold text-[#0b1e3b]">
                          Institutional Standard
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Simple slide indicator */}
            <div className="flex justify-center items-center gap-1.5 mt-3.5">
              {philosophyPillars.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlide === idx ? 'w-5 bg-[#0b1e3b]' : 'w-1.5 bg-slate-300'
                  }`}
                  aria-label={`Go to tenet ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* DESKTOP ONLY: Standard 2-Column Grid (Unchanged) */}
          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {philosophyPillars.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-[#f59e0b] hover:shadow-md transition-all flex flex-col justify-between items-center text-center group"
              >
                <div className="space-y-3 text-center flex flex-col items-center w-full">
                  <div className="flex items-center justify-center w-full relative">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center border border-amber-100 group-hover:bg-amber-100 transition-colors">
                      {pillar.icon}
                    </div>
                    <span className="text-xs font-black font-mono text-slate-300 group-hover:text-[#f59e0b] transition-colors absolute right-0">
                      {pillar.number}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-[#0b1e3b] transition-colors font-serif text-center">
                    {pillar.title}
                  </h4>

                  <p className="text-xs font-semibold text-[#d97706] text-center">
                    {pillar.summary}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 w-full">
                  <span>District 322C4 Guideline</span>
                  <span className="font-semibold text-[#0b1e3b] group-hover:text-[#f59e0b] transition-colors">
                    Institutional Standard
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
