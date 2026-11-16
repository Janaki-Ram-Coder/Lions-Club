import React from 'react';
import { Eye, Users } from 'lucide-react';

interface PeacePrayerSectionProps {
  onNavigate?: (path: string) => void;
}

export const PeacePrayerSection: React.FC<PeacePrayerSectionProps> = ({ onNavigate }) => {
  const prayerLines = [
    'May the land of light shine peace',
    'May the endless space shower peace',
    'May the heart of earth don peace',
    'May the flow of waters ripple peace',
    'May the medicinal herbs gift peace',
    'May the vegetation growth grant peace',
    'May the learned noble spread peace',
    'May the Divine Spirits foster peace',
    'May the world be a shelter of peace',
    'May the peace be harbinger of peace',
    'May the true peace fill our lives',
    'And let it deliver our land of strifes.',
  ];

  return (
    <div className="w-full">
      {/* ========================================================================= */}
      {/* 1. OUR PEACE PRAYER SECTION                                                */}
      {/* ========================================================================= */}
      <section className="py-12 lg:py-16 bg-[#fafcff] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Eyebrow and Section Heading */}
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              OUR PEACE PRAYER
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0a2540] tracking-tight mb-8">
            Peace Prayer
          </h2>

          {/* Desktop Layout: 2 Columns */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Column: 12 Lines of Prayer */}
            <div className="lg:col-span-6 space-y-2">
              {prayerLines.map((line, idx) => (
                <p
                  key={idx}
                  className="text-base text-slate-700 font-serif leading-relaxed"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Right Column: Peace Prayer Image */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-amber-200/80 bg-white group relative">
                <img
                  src="images/prayer.jpg"
                  onError={(e) => {
                    e.currentTarget.src = '/images/prayer.jpg';
                  }}
                  alt="Hands clasped in prayer for peace"
                  className="w-full h-auto object-cover max-h-[420px] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

                {/* Circular White/Gold Dove Badge at Bottom-Left */}
                <div className="absolute bottom-4 left-4 z-10">
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-[#e5a93c] p-2 shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform">
                    {/* Dove carrying olive branch SVG */}
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      className="w-8 h-8 text-[#b45309]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M38 12C33 13 29 18 27 21C24 16 19 12 14 11C11 10.5 8 12 8 15C8 22 17 28 22 30C19 33 14 35 10 35C16 38 23 37 28 33C31 36 36 37 40 37C38 33 36 29 36 25C40 22 42 17 40 13C39.5 12.2 38.8 11.8 38 12Z"
                        stroke="#b45309"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="#fef3c7"
                      />
                      <path
                        d="M18 17C16 15 13 14 10 14"
                        stroke="#16a34a"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <circle cx="11" cy="13" r="1.5" fill="#16a34a" />
                      <circle cx="15" cy="15" r="1.5" fill="#16a34a" />
                      <circle cx="34" cy="17" r="1" fill="#b45309" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout: Prayer Text Above, Praying Hands Card Below */}
          <div className="block lg:hidden space-y-6">
            <div className="space-y-1 text-slate-700">
              {prayerLines.map((line, idx) => (
                <p key={idx} className="text-xs sm:text-sm font-serif leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            {/* Mobile Card: Peace Prayer Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-amber-200/90 bg-slate-900">
              <img
                src="images/prayer.jpg"
                onError={(e) => {
                  e.currentTarget.src = '/images/prayer.jpg';
                }}
                alt="Hands clasped in prayer for peace"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

              {/* Dove Badge at Bottom-Left */}
              <div className="absolute bottom-3 left-3 z-10">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#e5a93c] p-1.5 shadow-md flex items-center justify-center">
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    className="w-7 h-7 text-[#b45309]"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M38 12C33 13 29 18 27 21C24 16 19 12 14 11C11 10.5 8 12 8 15C8 22 17 28 22 30C19 33 14 35 10 35C16 38 23 37 28 33C31 36 36 37 40 37C38 33 36 29 36 25C40 22 42 17 40 13C39.5 12.2 38.8 11.8 38 12Z"
                      stroke="#b45309"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="#fef3c7"
                    />
                    <path
                      d="M18 17C16 15 13 14 10 14"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THE LION'S EMBLEM SECTION                                               */}
      {/* ========================================================================= */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Eyebrow and Section Heading */}
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              THE LION&apos;S EMBLEM
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0a2540] tracking-tight mb-8">
            The Lion&apos;s Emblem
          </h2>

          {/* Desktop Layout: 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Description */}
            <div className="lg:col-span-5 space-y-4 text-slate-700 leading-relaxed font-sans text-sm sm:text-base">
              <p>
                The word &lsquo;LIONS&rsquo; consists of 5 letters in which &lsquo;L&rsquo; stands for Liberty, &lsquo;I&rsquo; for Intelligence, &lsquo;O&rsquo; for Our Nation&apos;s Safety, &lsquo;N&rsquo; for National, and &lsquo;S&rsquo; for Service.
              </p>
              <p>
                Besides the above letter &lsquo;L&rsquo;, LION, stands for LOVE, LOYALTY, LIFE, LABOUR and LIBOUR. The Lion with its stands for loyalty and service, and the emblem is the symbol of Lions project.
              </p>
            </div>

            {/* Right Column: Official Emblem Graphic */}
            <div className="lg:col-span-7">
              <div className="bg-white flex items-center justify-center">
                <img
                  src="images/emblem.png"
                  onError={(e) => {
                    e.currentTarget.src = '/images/emblem.png';
                  }}
                  alt="Lions International Official Emblem"
                  className="w-full h-auto max-h-[460px] object-contain"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OUR VISION & MISSION SECTION                                            */}
      {/* ========================================================================= */}
      <section className="py-12 lg:py-16 bg-[#0a1e3b] text-white relative overflow-hidden">
        {/* Subtle decorative lion watermark background */}
        <div className="absolute -left-12 -bottom-12 w-96 h-96 opacity-10 pointer-events-none select-none">
          <img
            src="images/Logo-LCI-Transparant.png"
            alt=""
            className="w-full h-full object-contain filter invert"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Eyebrow + Title */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#e5a93c]">
                  OUR VISION &amp; MISSION
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight leading-tight">
                Our Vision &amp; Mission
              </h2>
            </div>

            {/* Right Column: Two Distinct Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
              
              {/* Card 1: LCI Vision Statement */}
              <div className="bg-[#0e264a]/90 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-blue-400/20 shadow-md flex flex-col justify-between hover:border-[#e5a93c]/50 transition-colors">
                <div className="space-y-4">
                  {/* Eye Icon Circle */}
                  <div className="w-12 h-12 rounded-full border border-amber-400/50 bg-amber-400/10 flex items-center justify-center text-[#e5a93c]">
                    <Eye className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#e5a93c] mb-2 font-mono">
                      LCI VISION STATEMENT
                    </h3>
                    <p className="text-sm sm:text-base text-blue-50/95 font-serif italic leading-relaxed">
                      &ldquo;To be the global leader in community and humanitarian service&rdquo;.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: LCI Mission Statement */}
              <div className="bg-[#0e264a]/90 backdrop-blur-xs rounded-2xl p-6 sm:p-7 border border-blue-400/20 shadow-md flex flex-col justify-between hover:border-[#e5a93c]/50 transition-colors">
                <div className="space-y-4">
                  {/* Users Icon Circle */}
                  <div className="w-12 h-12 rounded-full border border-amber-400/50 bg-amber-400/10 flex items-center justify-center text-[#e5a93c]">
                    <Users className="w-6 h-6 stroke-[1.8]" />
                  </div>

                  <div>
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#e5a93c] mb-2 font-mono">
                      LCI MISSION STATEMENT
                    </h3>
                    <p className="text-sm sm:text-base text-blue-50/95 font-serif italic leading-relaxed">
                      &ldquo;To empower volunteers to serve their communities, meet humanitarian needs, encourage peace and promote international understanding through Lions Clubs&rdquo;.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Elegant Gold Wave Curve at Bottom */}
        <div className="absolute bottom-0 right-0 left-0 h-4 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full object-cover object-bottom"
            preserveAspectRatio="none"
          >
            <path
              d="M0 16H1440V12C1080 0 720 16 360 8C180 4 0 16 0 16Z"
              fill="#e5a93c"
              opacity="0.3"
            />
          </svg>
        </div>
      </section>
    </div>
  );
};
