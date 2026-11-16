import React, { useState } from 'react';
import { 
  ArrowRight, Users, TrendingUp, UserCheck, 
  Activity, Award, Trees, ChevronRight,
  ChevronDown, ChevronUp
} from 'lucide-react';

interface DistrictGoalsActivitiesSectionProps {
  onNavigate: (path: string) => void;
  onOpenProject?: (projectSlug: string) => void;
}

export const DistrictGoalsActivitiesSection: React.FC<DistrictGoalsActivitiesSectionProps> = ({
  onNavigate,
}) => {
  const [showLeadershipMore, setShowLeadershipMore] = useState(false);
  return (
    <div className="w-full">
      {/* ========================================================================= */}
      {/* 4. DISTRICT GOAL 2026-27 SECTION                                          */}
      {/* ========================================================================= */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Eyebrow, Title, Subtitle, Text, Learn More Button */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
                  OUR GOALS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0a2540] tracking-tight leading-tight">
                District Goal 2026-27
              </h2>

              <p className="text-sm sm:text-base font-serif font-semibold text-slate-800 leading-snug">
                Together for a stronger community, a brighter future.
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg">
                Our district is committed to creating lasting impact through service, leadership and unity. We work towards a healthier, safer and more inclusive society by supporting both local and global initiatives.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0a2540] hover:bg-[#07182c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer group"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: Card containing Our Key Goals & Dartboard Visual */}
            <div className="lg:col-span-7">
              <div className="bg-[#f9fbfd] rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
                
                {/* Left Part (Key Goals List) */}
                <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#0a2540] mb-5">
                    Our Key Goals
                  </h3>

                  <div className="space-y-4">
                    {/* Goal 1 */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#e5a93c] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                        1
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        Implementations of International Programs and promotion of International Presidents Slogan &ldquo;Rooted in Service - Service in Rooted&rdquo;.
                      </p>
                    </div>

                    {/* Goal 2 */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#e5a93c] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                        2
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        Implementation of multiple programs and One Multiple One Activity.
                      </p>
                    </div>

                    {/* Goal 3 */}
                    <div className="flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#e5a93c] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                        3
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                        Promotion of District Slogan &ldquo;Join Hands Serve Hearts&rdquo;.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Part: Key Goals Graphic */}
                <div className="md:col-span-5 relative min-h-[220px] md:min-h-[320px] overflow-hidden bg-slate-900 flex items-center justify-center">
                  <img
                    src="images/sevice.avif"
                    onError={(e) => {
                      e.currentTarget.src = '/images/sevice.avif';
                    }}
                    alt="Service Builds a Better Tomorrow - Our Key Goals"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Ribbon Banner at Bottom */}
                  <div className="absolute bottom-3 inset-x-3 bg-gradient-to-r from-[#0a2540]/90 to-[#0c2f55]/90 backdrop-blur-xs border border-amber-300/40 rounded-xl p-3 text-center shadow-lg">
                    <p className="text-xs sm:text-sm font-serif italic text-amber-200 font-bold tracking-wide">
                      Service Builds a Better Tomorrow
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OUR ACTIVITIES - CLUB EXTENSION & GROWTH SECTION                         */}
      {/* ========================================================================= */}
      <section className="py-14 lg:py-18 bg-[#0a2540] text-white relative overflow-hidden">
        {/* Subtle decorative leaf watermark in the corner */}
        <div className="absolute right-0 top-0 w-80 h-80 opacity-5 pointer-events-none">
          <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full text-white">
            <path d="M45,-75C58,-68,67,-55,75,-41C82,-27,87,-14,86,0C85,14,78,28,69,40C60,53,49,63,36,71C23,78,9,83,-6,84C-21,85,-42,82,-57,72C-72,62,-80,45,-84,28C-88,11,-88,-8,-82,-24C-76,-40,-64,-53,-50,-62C-36,-71,-18,-76,-1,-74C16,-72,32,-82,45,-75Z" transform="translate(100 100)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left Column: Eyebrow, Title, Subtitle, Text, Explore More Button */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#e5a93c]">
                  OUR ACTIVITIES
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white tracking-tight leading-tight">
                Club Extension &amp; Growth
              </h2>

              <p className="text-sm sm:text-base font-serif font-medium text-blue-200 leading-snug">
                Expanding our reach, increasing our impact.
              </p>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We are committed to growing our Lions family and building stronger clubs for a greater tomorrow.
              </p>

              <div className="pt-2 hidden lg:block">
                <button
                  type="button"
                  onClick={() => onNavigate('/clubs')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/80 hover:bg-white hover:text-[#0a2540] text-white text-xs sm:text-sm font-bold transition-all cursor-pointer group"
                >
                  <span>Explore More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: 3 Cards */}
            <div className="lg:col-span-8">
              
              {/* Desktop 3-Column Cards */}
              <div className="hidden md:grid md:grid-cols-3 gap-4 lg:gap-5">
                
                {/* Card 01: Club Extension */}
                <div className="bg-[#081e36]/90 rounded-2xl p-5 lg:p-6 border border-blue-500/20 shadow-md flex flex-col justify-start hover:border-[#e5a93c]/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#e5a93c] text-white flex items-center justify-center mb-3 shadow-xs">
                    <Users className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="text-xl lg:text-2xl font-serif font-bold text-[#e5a93c]">
                    01
                  </span>
                  <h3 className="text-base lg:text-lg font-bold font-serif text-white mb-3 mt-1">
                    Club Extension
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-[#e5a93c]">•</span>
                      <span>Seven New Lions Clubs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#e5a93c]">•</span>
                      <span>Four New Leo Clubs</span>
                    </li>
                  </ul>
                </div>

                {/* Card 02: Membership Growth */}
                <div className="bg-[#081e36]/90 rounded-2xl p-5 lg:p-6 border border-blue-500/20 shadow-md flex flex-col justify-start hover:border-[#e5a93c]/50 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-[#0088cc] text-white flex items-center justify-center mb-3 shadow-xs">
                    <TrendingUp className="w-6 h-6 stroke-[2]" />
                  </div>
                  <span className="text-xl lg:text-2xl font-serif font-bold text-[#e5a93c]">
                    02
                  </span>
                  <h3 className="text-base lg:text-lg font-bold font-serif text-white mb-3 mt-1">
                    Membership Growth
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-[#e5a93c]">•</span>
                      <span>10% net growth in membership</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#e5a93c]">•</span>
                      <span>Increase membership strength (less than 20 to minimum 20)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#e5a93c]">•</span>
                      <span>Enrollment of new women and youth members</span>
                    </li>
                  </ul>
                </div>

                {/* Card 03: Leadership Development */}
                <div className="bg-[#081e36]/90 rounded-2xl p-5 lg:p-6 border border-blue-500/20 shadow-md flex flex-col justify-between hover:border-[#e5a93c]/50 transition-colors">
                  <div>
                    <div className="w-12 h-12 rounded-full bg-[#e5a93c] text-white flex items-center justify-center mb-3 shadow-xs">
                      <UserCheck className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-xl lg:text-2xl font-serif font-bold text-[#e5a93c]">
                      03
                    </span>
                    <h3 className="text-base lg:text-lg font-bold font-serif text-white mb-3 mt-1">
                      Leadership Development
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300 leading-snug">
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#e5a93c]">•</span>
                        <span>Regional Level PST &amp; VP-One Training</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#e5a93c]">•</span>
                        <span>RC/ZC Schooling</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#e5a93c]">•</span>
                        <span>Cabinet Officer&apos;s Schooling</span>
                      </li>

                      {showLeadershipMore && (
                        <>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>Mission 1.5 Conclave</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>DLLI (District Lion Leadership Institute)</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>CGL Training Program</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>New member orientation</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>YLLI (Young Lions Leadership Institute)</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>RLLI (Regional Leadership Institute)</span>
                          </li>
                          <li className="flex items-start gap-1.5 animate-in fade-in duration-200">
                            <span className="text-[#e5a93c]">•</span>
                            <span>Encourage members for LLC</span>
                          </li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="pt-3 mt-2 border-t border-blue-500/20">
                    <button
                      type="button"
                      onClick={() => setShowLeadershipMore(!showLeadershipMore)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e5a93c] hover:text-[#f7c261] transition-colors cursor-pointer py-0.5"
                    >
                      <span>{showLeadershipMore ? 'Show less' : 'Read more...'}</span>
                      {showLeadershipMore ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

              </div>

              {/* Mobile View: Stacked Cards (Matching Right Mockup) */}
              <div className="block md:hidden space-y-3">
                
                {/* Mobile Card 01 */}
                <div className="bg-[#081e36]/90 rounded-xl p-4 border border-blue-500/30 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#e5a93c] text-white flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#e5a93c]">01</span>
                      <h3 className="text-sm font-bold text-white font-serif">Club Extension</h3>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Seven New Lions Clubs • Four New Leo Clubs
                    </p>
                  </div>
                </div>

                {/* Mobile Card 02 */}
                <div className="bg-[#081e36]/90 rounded-xl p-4 border border-blue-500/30 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#0088cc] text-white flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-[#e5a93c]">02</span>
                      <h3 className="text-sm font-bold text-white font-serif">Membership Growth</h3>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">
                      10% net growth in membership • Increase strength (min 20) • Women &amp; youth enrollment
                    </p>
                  </div>
                </div>

                {/* Mobile Card 03 */}
                <div className="bg-[#081e36]/90 rounded-xl p-4 border border-blue-500/30 flex flex-col gap-2.5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shrink-0">
                      <UserCheck className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#e5a93c]">03</span>
                        <h3 className="text-sm font-bold text-white font-serif">Leadership Development</h3>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Regional Level PST &amp; VP-One Training • RC/ZC Schooling • Cabinet Officer&apos;s Schooling
                      </p>
                    </div>
                  </div>

                  {showLeadershipMore && (
                    <div className="pl-16 pr-2 space-y-1 text-xs text-slate-300 border-t border-blue-500/20 pt-2 animate-in fade-in duration-200">
                      <p>• Mission 1.5 Conclave</p>
                      <p>• DLLI (District Lion Leadership Institute)</p>
                      <p>• CGL Training Program</p>
                      <p>• New member orientation</p>
                      <p>• YLLI (Young Lions Leadership Institute)</p>
                      <p>• RLLI (Regional Leadership Institute)</p>
                      <p>• Encourage members for LLC</p>
                    </div>
                  )}

                  <div className="pl-16">
                    <button
                      type="button"
                      onClick={() => setShowLeadershipMore(!showLeadershipMore)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e5a93c] hover:text-[#f7c261] transition-colors cursor-pointer"
                    >
                      <span>{showLeadershipMore ? 'Show less' : 'Read more...'}</span>
                      {showLeadershipMore ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Mobile Explore More Button */}
                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => onNavigate('/clubs')}
                    className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/80 hover:bg-white hover:text-[#0a2540] text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. OUR SIGNATURE PROJECTS - CREATING A BETTER TOMORROW                      */}
      {/* ========================================================================= */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Eyebrow, Title, Paragraph, Button */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 sm:w-10 h-0.75 bg-[#e5a93c] rounded-full inline-block"></span>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
                  OUR SIGNATURE PROJECTS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0a2540] tracking-tight leading-tight">
                Creating a Better Tomorrow
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Through our various initiatives, we bring hope, health, and opportunities to communities. Our signature projects focus on public relations, humanitarian service, and community development.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/activities')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0a2540] hover:bg-[#07182c] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer group"
                >
                  <span>View All Activities</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: 3 Signature Project Cards */}
            <div className="lg:col-span-8">
              
              {/* Desktop: 3 Cards Grid */}
              <div className="hidden sm:grid sm:grid-cols-3 gap-5">
                
                {/* Project 1: Mobile Health Van */}
                <div className="bg-[#f9fbfd] rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div className="h-36 rounded-xl overflow-hidden mb-3.5 relative bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80"
                        alt="Mobile Health Van"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Activity className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold font-serif text-[#0a2540] pt-1">
                        Mobile Health Van
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Bringing essential healthcare facilities to every corner of our district.
                    </p>
                  </div>
                </div>

                {/* Project 2: Peace Poster Contest */}
                <div className="bg-[#f9fbfd] rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div className="h-36 rounded-xl overflow-hidden mb-3.5 relative bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
                        alt="Peace Poster Contest"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Award className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold font-serif text-[#0a2540] pt-1">
                        Peace Poster Contest
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Inspiring young minds to build a more peaceful world.
                    </p>
                  </div>
                </div>

                {/* Project 3: Community Service */}
                <div className="bg-[#f9fbfd] rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    <div className="h-36 rounded-xl overflow-hidden mb-3.5 relative bg-slate-100">
                      <img
                        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
                        alt="Community Service"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Trees className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold font-serif text-[#0a2540] pt-1">
                        Community Service
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      Empowering lives through education, health, environment and more.
                    </p>
                  </div>
                </div>

              </div>

              {/* Mobile View: Single Featured Card Matching Right Mockup */}
              <div className="block sm:hidden">
                <div 
                  onClick={() => onNavigate('/activities')}
                  className="bg-[#f9fbfd] rounded-2xl border border-slate-200 p-3 shadow-xs flex items-center gap-3.5 cursor-pointer hover:border-[#0a2540] transition-colors"
                >
                  <div className="w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=400&q=80"
                      alt="Mobile Health Van"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs sm:text-sm font-bold font-serif text-[#0a2540] mb-0.5">
                      Mobile Health Van
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">
                      Bringing essential healthcare facilities to every corner of our district.
                    </p>
                  </div>

                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
};
