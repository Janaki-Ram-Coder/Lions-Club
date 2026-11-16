import React, { useState } from 'react';
import { 
  Heart, Users, Award, Shield, CheckCircle2, 
  Send, Sparkles, HelpCircle 
} from 'lucide-react';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { LionsEmblem } from '../common/LionsEmblem';

interface JoinUsPageProps {
  onNavigate: (path: string) => void;
}

export const JoinUsPage: React.FC<JoinUsPageProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Rayagada',
    profession: '',
    interest: 'Community & Health Service',
    sponsor: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* 1. NAVY BANNER */}
      <section className="relative bg-[#0b1e3b] text-white py-14 border-b border-slate-800 overflow-hidden">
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
          <Breadcrumbs
            items={[
              { label: 'Home', onClick: () => onNavigate('/') },
              { label: 'Join Us', active: true },
            ]}
          />
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
                Become a Lion • Join District 322C4
              </h1>
              <p className="text-slate-300 text-sm max-w-2xl mt-1">
                Join 1.4 million men and women around the globe who serve where needs arise. Experience fellowship, leadership opportunities, and genuine community transformation.
              </p>
            </div>
            <div className="hidden md:flex items-center p-3 bg-white/10 rounded-xl border border-white/10 backdrop-blur-xs">
              <LionsEmblem size="lg" showText={true} textColor="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY JOIN US PILLARS */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#f59e0b]">
              Why Join
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif mt-1">
              The Meaning of Being a Lion
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0b1e3b] flex items-center justify-center mb-3">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Impactful Service</h3>
              <p className="text-xs text-slate-500 mt-1">Directly help children, seniors, and tribal families in need.</p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0b1e3b] flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Lifelong Fellowship</h3>
              <p className="text-xs text-slate-500 mt-1">Form enduring friendships with principled leaders and professionals.</p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0b1e3b] flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Leadership Growth</h3>
              <p className="text-xs text-slate-500 mt-1">Develop organizational, public speaking, and project leadership skills.</p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0b1e3b] flex items-center justify-center mb-3">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Global Network</h3>
              <p className="text-xs text-slate-500 mt-1">Access international conventions, grants, and Lions worldwide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. APPLICATION & ADMISSION PROCESS */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 4-Step Process */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-slate-900 font-serif">
                Membership Induction Process
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                {[
                  { step: '01', title: 'Submit Expression of Interest', desc: 'Fill out the application form with your professional background and location.' },
                  { step: '02', title: 'Club Committee Review', desc: 'Your profile will be forwarded to the Membership Chair of the nearest Lions Club.' },
                  { step: '03', title: 'Attend Fellowship Meeting', desc: 'Join an upcoming regular meeting as an invited guest to experience our service culture.' },
                  { step: '04', title: 'Formal Induction & Pinning', desc: 'Receive your official Lions International membership kit, lapel pin, and charter credentials.' },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="w-7 h-7 rounded-full bg-[#0b1e3b] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Application Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="text-xl font-bold text-slate-900 font-serif mb-2">
              Membership Application Form
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Prospective members are invited to apply. Our District Membership Development Committee will connect you with a local club.
            </p>

            {submitted ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-3 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-emerald-900">Application Submitted!</h3>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                  Thank you for your interest in joining Lions Clubs International District 322C4. The Membership Chairperson of your selected city will contact you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Rajesh Sharma"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">City / Preferred Location *</label>
                    <select
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden text-slate-700"
                    >
                      <option value="Rayagada">Rayagada</option>
                      <option value="Bhubaneswar">Bhubaneswar</option>
                      <option value="Cuttack">Cuttack</option>
                      <option value="Ganjam">Ganjam</option>
                      <option value="Koraput">Koraput</option>
                      <option value="Kandhamal">Kandhamal</option>
                      <option value="Other District 322C4 City">Other District 322C4 City</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Profession / Occupation *</label>
                    <input
                      type="text"
                      required
                      value={formData.profession}
                      onChange={e => setFormData({ ...formData, profession: e.target.value })}
                      placeholder="e.g., Business Owner, Doctor, Educator"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">Sponsoring Lion (Optional)</label>
                    <input
                      type="text"
                      value={formData.sponsor}
                      onChange={e => setFormData({ ...formData, sponsor: e.target.value })}
                      placeholder="Name of Lion who introduced you"
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Primary Area of Service Interest</label>
                  <select
                    value={formData.interest}
                    onChange={e => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden text-slate-700"
                  >
                    <option value="Health & Vision Screenings">Health & Vision Screenings</option>
                    <option value="Youth Mentorship & Education">Youth Mentorship & Education</option>
                    <option value="Tree Plantation & Environment">Tree Plantation & Environment</option>
                    <option value="Disaster Relief & Community Aid">Disaster Relief & Community Aid</option>
                    <option value="Women & Family Empowerment">Women & Family Empowerment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-1">Why would you like to join Lions Clubs? *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us briefly about your motivation to serve..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg outline-hidden focus:border-[#0b1e3b]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3 text-xs font-bold uppercase tracking-wider text-[#07152b] bg-[#f59e0b] hover:bg-[#d97706] rounded-md transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Application</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
