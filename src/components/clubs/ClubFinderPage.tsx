import React, { useState } from 'react';
import { 
  Search, MapPin, Users, Calendar, ArrowRight, ArrowLeft, 
  Check, Building, Globe, Mail, Phone, Navigation, Sparkles 
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { LionsEmblem } from '../common/LionsEmblem';
import { useData } from '../../context/DataContext';
import { AreaLocation, Club } from '../../types';

interface ClubFinderPageProps {
  onNavigate: (path: string) => void;
  onSelectClub: (clubSlug: string, cityId?: string, initialTab?: string) => void;
}

export const ClubFinderPage: React.FC<ClubFinderPageProps> = ({
  onNavigate,
  onSelectClub,
}) => {
  const { district, areas, clubs } = useData();

  // Wizard state: 1 = Select District, 2 = Select City/Area, 3 = Select Club
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('district-322c4');
  const [selectedAreaId, setSelectedAreaId] = useState<string>(areas[0]?.id || 'rayagada');
  const [selectedClubId, setSelectedClubId] = useState<string>('');

  const [districtSearch, setDistrictSearch] = useState('');
  const [areaSearch, setAreaSearch] = useState('');
  const [clubSearch, setClubSearch] = useState('');

  // Derived selections
  const activeArea = areas.find(a => a.id === selectedAreaId) || areas[0];
  const clubsInActiveArea = clubs.filter(c => c.cityId === selectedAreaId);
  const activeClub = clubs.find(c => c.id === selectedClubId) || clubsInActiveArea[0] || clubs[0];

  // Filtered areas
  const filteredAreas = areas.filter(a => 
    a.name.toLowerCase().includes(areaSearch.toLowerCase())
  );

  const filteredClubs = clubsInActiveArea.filter(c => 
    c.name.toLowerCase().includes(clubSearch.toLowerCase())
  );

  const handleDistrictSelect = () => {
    setCurrentStep(2);
  };

  const handleAreaSelect = (area: AreaLocation) => {
    setSelectedAreaId(area.id);
    const clubsInArea = clubs.filter(c => c.cityId === area.id);
    if (clubsInArea.length > 0) {
      setSelectedClubId(clubsInArea[0].id);
    }
  };

  const handleAreaContinue = () => {
    setCurrentStep(3);
  };

  const handleClubSelect = (club: Club) => {
    setSelectedClubId(club.id);
  };

  const handleLaunchClub = (club: Club) => {
    onSelectClub(club.slug, club.cityId);
  };

  // Dynamic breadcrumb items based on current step
  const breadcrumbItems: { label: string; onClick?: () => void; active?: boolean }[] = [
    { label: 'Home', onClick: () => onNavigate('/') },
    { label: 'Clubs', onClick: () => setCurrentStep(1) },
  ];

  if (currentStep >= 2) {
    breadcrumbItems.push({ 
      label: 'Odisha (322C4)', 
      onClick: () => setCurrentStep(2) 
    });
  }

  if (currentStep >= 3 && activeArea) {
    breadcrumbItems.push({ 
      label: activeArea.name, 
      active: true 
    });
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* 1. NAVY BANNER (Matching 2.jpeg) */}
      <section className="relative bg-[#0b1e3b] text-white py-12 border-b border-slate-800 overflow-hidden">
        {/* Background Logo Watermark with low opacity centered */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 select-none overflow-hidden">
          <img
            src="/images/Logo-LCI-Transparant.png"
            alt=""
            aria-hidden="true"
            className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Breadcrumbs items={breadcrumbItems} />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
                Find a Lions Club
              </h1>
              <p className="text-slate-300 text-sm max-w-2xl mt-1">
                Explore Lions Clubs across our district through our progressive step-by-step locator.
              </p>
            </div>
            <div className="hidden md:flex items-center p-3 bg-white/10 rounded-xl border border-white/10 backdrop-blur-xs">
              <LionsEmblem size="lg" showText={true} textColor="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROGRESS STEP INDICATOR (01 District -> 02 City / Area -> 03 Club) */}
      <section className="bg-white border-b border-slate-200 sticky top-20 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {/* Step 1 */}
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className={`flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                currentStep === 1
                  ? 'text-[#0b1e3b]'
                  : currentStep > 1
                  ? 'text-emerald-700'
                  : 'text-slate-400'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep === 1
                  ? 'bg-[#0b1e3b] text-white'
                  : currentStep > 1
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-400'
              }`}>
                {currentStep > 1 ? <Check className="w-4 h-4" /> : '01'}
              </div>
              <span className="hidden sm:inline">District</span>
            </button>

            <div className={`flex-1 h-0.5 mx-3 sm:mx-6 ${currentStep > 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

            {/* Step 2 */}
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className={`flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                currentStep === 2
                  ? 'text-[#0b1e3b]'
                  : currentStep > 2
                  ? 'text-emerald-700'
                  : 'text-slate-400'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep === 2
                  ? 'bg-[#0b1e3b] text-white'
                  : currentStep > 2
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-400'
              }`}>
                {currentStep > 2 ? <Check className="w-4 h-4" /> : '02'}
              </div>
              <span className="hidden sm:inline">City / Area</span>
            </button>

            <div className={`flex-1 h-0.5 mx-3 sm:mx-6 ${currentStep > 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />

            {/* Step 3 */}
            <button
              type="button"
              onClick={() => currentStep >= 2 && setCurrentStep(3)}
              className={`flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                currentStep === 3
                  ? 'text-[#0b1e3b]'
                  : 'text-slate-400'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                currentStep === 3
                  ? 'bg-[#0b1e3b] text-white'
                  : 'bg-slate-100 text-slate-400'
              }`}>
                03
              </div>
              <span className="hidden sm:inline">Club Directory</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. STEP CONTENT */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* ================= STEP 1: SELECT DISTRICT ================= */}
        {currentStep === 1 && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
                STEP 1 OF 3
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif mt-1">
                Select District
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Select your administrative Lions district from the registry below.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: District Selection Card */}
              <div className="lg:col-span-6 space-y-4">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search district (e.g., Odisha, 322C4)..."
                    value={districtSearch}
                    onChange={(e) => setDistrictSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-hidden focus:border-[#0b1e3b] focus:ring-1 focus:ring-[#0b1e3b]"
                  />
                </div>

                <div
                  onClick={() => setSelectedDistrictId('district-322c4')}
                  className={`p-6 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    selectedDistrictId === 'district-322c4'
                      ? 'bg-blue-50/50 border-[#0b1e3b] shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <LionsEmblem size="md" />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {district.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Odisha Jurisdiction • {district.totalClubs} Active Clubs
                      </p>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#0b1e3b] text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Additional simulated districts if searched */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500">
                  <p className="font-semibold text-slate-700">Jurisdiction Note:</p>
                  <p className="mt-1">
                    District 322C4 covers major municipal and tribal territories in Southern and Coastal Odisha including Rayagada, Bhubaneswar, Cuttack, Ganjam, Koraput, and Kandhamal.
                  </p>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleDistrictSelect}
                    className="px-6 py-3 text-sm font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md transition-all shadow-xs inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Next: Select City / Area</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right: Interactive State Map Visual (Matching 2.jpeg) */}
              <div className="lg:col-span-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col items-center justify-center text-center relative min-h-[380px]">
                <div className="w-full max-w-sm relative">
                  {/* Decorative Odisha stylized geographic outline card */}
                  <div className="w-56 h-56 mx-auto rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200 flex flex-col items-center justify-center p-6 shadow-inner relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0b1e3b_1px,transparent_1px)] [background-size:12px_12px]" />
                    <MapPin className="w-12 h-12 text-[#0b1e3b] mb-2 animate-bounce" />
                    <span className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                      Odisha
                    </span>
                    <span className="text-xs text-slate-600 font-medium mt-1">
                      {district.totalClubs} Clubs in District 322C4
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-4 py-2 rounded-full border border-slate-200">
                  <Building className="w-4 h-4 text-[#f59e0b]" />
                  <span>Total Active Clubs: <strong>{district.totalClubs} Clubs</strong></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 2: SELECT CITY / AREA ================= */}
        {currentStep === 2 && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
                  STEP 2 OF 3
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif mt-1">
                  Select City / Area
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  District: <strong>Odisha District 322C4</strong> • Select your location.
                </p>
              </div>

              <div className="w-full sm:w-72">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search city or area..."
                    value={areaSearch}
                    onChange={(e) => setAreaSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-hidden focus:border-[#0b1e3b]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Searchable Areas List (Matching 2.jpeg) */}
              <div className="lg:col-span-6 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                {filteredAreas.map((area) => {
                  const isSelected = area.id === selectedAreaId;
                  return (
                    <div
                      key={area.id}
                      onClick={() => handleAreaSelect(area)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-50 border-[#0b1e3b] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#0b1e3b] text-white' : 'bg-slate-100 text-slate-500'}`}>
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">
                            {area.name}
                          </h3>
                          <span className="text-xs text-slate-500">
                            {area.clubCount} Lions Clubs
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                        isSelected ? 'bg-[#0b1e3b] text-white' : 'border border-slate-300 text-transparent'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: Visual Region Highlight Card (Matching 2.jpeg) */}
              <div className="lg:col-span-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between min-h-[460px]">
                <div className="space-y-6">
                  {/* Stylized Rayagada Highlight Badge */}
                  <div className="w-56 h-48 mx-auto rounded-2xl bg-[#0b1e3b] text-white flex flex-col items-center justify-center p-6 shadow-md relative overflow-hidden">
                    <div className="absolute top-2 right-2 text-[10px] uppercase font-bold text-[#fbbf24] px-2 py-0.5 bg-white/10 rounded-full">
                      Selected
                    </div>
                    <MapPin className="w-8 h-8 text-[#fbbf24] mb-2" />
                    <h3 className="text-xl font-bold font-serif">{activeArea.name}</h3>
                    <span className="text-xs text-blue-200 mt-1">
                      {activeArea.clubCount} Lions Clubs
                    </span>
                  </div>

                  <div className="space-y-2 text-center">
                    <h4 className="text-base font-bold text-slate-900">
                      Lions Service in {activeArea.name}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                      {activeArea.description || 'Vibrant network of service clubs organizing regular health camps, youth scholarships, and humanitarian programs.'}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAreaContinue}
                    className="px-6 py-2.5 text-xs font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>View: Select Club ({activeArea.name})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 3: SELECT CLUB (Matching 2.jpeg) ================= */}
        {currentStep === 3 && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
                  STEP 3 OF 3
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif mt-1">
                  Lions Clubs in {activeArea.name}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  {clubsInActiveArea.length} Lions Clubs found in {activeArea.name}. Select a club to preview or explore its dedicated website.
                </p>
              </div>

              <div className="w-full sm:w-72">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder={`Search clubs in ${activeArea.name}...`}
                    value={clubSearch}
                    onChange={(e) => setClubSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs outline-hidden focus:border-[#0b1e3b]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: 3 Professional Club Cards (Matching 2.jpeg) */}
              <div className="lg:col-span-6 space-y-4">
                {filteredClubs.length === 0 ? (
                  <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-slate-500 text-sm">
                    {clubSearch ? `No clubs matching "${clubSearch}".` : 'Official club records for this area are currently being compiled.'}
                  </div>
                ) : (
                  filteredClubs.map((club) => {
                    const isSelected = activeClub && club.id === activeClub.id;
                    return (
                      <div
                        key={club.id}
                        onClick={() => handleClubSelect(club)}
                        className={`p-5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between group ${
                          isSelected
                            ? 'bg-blue-50/60 border-[#0b1e3b] shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200 group-hover:border-[#f59e0b] transition-colors">
                            <LionsEmblem size="sm" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0b1e3b]">
                              {club.name}
                            </h3>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                              <span>Chartered: {club.charterDate}</span>
                              <span>•</span>
                              <span className="font-semibold text-slate-700">{club.memberCount} Members</span>
                            </div>
                          </div>
                        </div>

                        <ArrowRight className={`w-5 h-5 transition-transform ${
                          isSelected ? 'text-[#0b1e3b] translate-x-1' : 'text-slate-300 group-hover:text-slate-500'
                        }`} />
                      </div>
                    );
                  })
                )}

                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Cities</span>
                  </button>
                </div>
              </div>

              {/* Right: Club Details Preview Panel */}
              <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
                {activeClub ? (
                  <>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Club Details
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 bg-amber-50 text-[#f59e0b] border border-amber-200 rounded-full">
                        Active Charter
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        <LionsEmblem size="md" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 font-serif">
                          {activeClub.name}
                        </h3>
                        <p className="text-xs text-slate-500 italic mt-0.5">
                          &quot;{activeClub.motto || 'We Serve'}&quot;
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {activeClub.cityName}, Odisha
                        </p>
                      </div>
                    </div>

                    {/* Information Grid */}
                    <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <div>
                        <span className="block text-slate-400 text-[11px]">Charter Date</span>
                        <span className="font-semibold text-slate-800">{activeClub.charterDate}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[11px]">Club ID</span>
                        <span className="font-semibold text-slate-800">{activeClub.clubId}</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[11px]">Total Members</span>
                        <span className="font-semibold text-slate-800">{activeClub.memberCount} Members</span>
                      </div>
                      <div>
                        <span className="block text-slate-400 text-[11px]">Meeting Schedule</span>
                        <span className="font-semibold text-slate-800">{activeClub.meetingSchedule}</span>
                      </div>
                      <div className="col-span-2 border-t border-slate-200/60 pt-2 mt-1">
                        <span className="block text-slate-400 text-[11px]">Meeting Venue</span>
                        <span className="font-semibold text-slate-800">{activeClub.venue}</span>
                      </div>
                    </div>

                    {/* Quick Action Buttons */}
                    <div className="grid grid-cols-4 gap-2 pt-1 text-center">
                      <a 
                        href={`mailto:${activeClub.email}`}
                        className="p-2.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-colors flex flex-col items-center gap-1 text-[11px] text-slate-700"
                      >
                        <Mail className="w-4 h-4 text-[#0b1e3b]" />
                        <span>Email</span>
                      </a>
                      <a 
                        href={`tel:${activeClub.phone}`}
                        className="p-2.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-colors flex flex-col items-center gap-1 text-[11px] text-slate-700"
                      >
                        <Phone className="w-4 h-4 text-[#0b1e3b]" />
                        <span>Phone</span>
                      </a>
                      <button 
                        type="button"
                        onClick={() => handleLaunchClub(activeClub)}
                        className="p-2.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-colors flex flex-col items-center gap-1 text-[11px] text-slate-700 cursor-pointer"
                      >
                        <Globe className="w-4 h-4 text-[#0b1e3b]" />
                        <span>Website</span>
                      </button>
                      <a 
                        href={`https://maps.google.com/?q=${encodeURIComponent(activeClub.venue + ', ' + activeClub.cityName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg border border-slate-200 hover:bg-blue-50 hover:border-blue-300 transition-colors flex flex-col items-center gap-1 text-[11px] text-slate-700"
                      >
                        <Navigation className="w-4 h-4 text-[#0b1e3b]" />
                        <span>Directions</span>
                      </a>
                    </div>

                    {/* Main Explore Club Button */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="px-4 py-3 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        ← Back to Cities
                      </button>

                      <button
                        type="button"
                        onClick={() => handleLaunchClub(activeClub)}
                        className="flex-1 py-3 px-6 text-sm font-bold text-white bg-[#0b1e3b] hover:bg-[#07152b] rounded-md transition-all shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Explore Club</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
                      <LionsEmblem size="md" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 font-serif">
                      Awaiting Original Club Details
                    </h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto mt-2 leading-relaxed">
                      Official club listings and meeting directories are currently being updated with verified district records.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="mt-6 px-5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Cities</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
