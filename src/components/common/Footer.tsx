import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin, Twitter } from 'lucide-react';
import { LionsEmblem } from './LionsEmblem';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#07152b] border-t border-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Column 1: District Brand & Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <LionsEmblem size="lg" showText={true} textColor="light" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              &quot;We Serve&quot; — Empowering volunteers to serve their communities, meet humanitarian needs, encourage peace, and promote international understanding.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 text-amber-300 border border-amber-400/20 text-xs font-semibold rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                Official District 322C4 Portal
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'Heritage and Foundation', path: '/heritage-foundation' },
                { label: 'Tradition and Code', path: '/traditions-code' },
                { label: 'District Cabinets', path: '/district-cabinets' },
                { label: 'District Cabinet Members', path: '/district-cabinet-members' },
                { label: 'Region & Zone Chairpersons', path: '/region-zone-chairpersons' },
                { label: 'Global Voices', path: '/global-voices' },
                { label: 'Council and Leaders', path: '/past-council-leaders' },
                { label: 'Clubs', path: '/clubs' },
                { label: 'Activities', path: '/activities' },
                { label: 'Global Framework', path: '/global-framework' },
                { label: 'News & Events', path: '/news-events' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-slate-400 hover:text-[#fbbf24] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Photo Gallery', path: '/clubs/rayagada/lions-club-of-rayagada?tab=gallery' },
                { label: 'Find a Club Near You', path: '/clubs' },
                { label: 'District Cabinets', path: '/district-cabinets' },
                { label: 'Region & Zone Chairpersons', path: '/region-zone-chairpersons' },
                { label: 'Membership Application', path: '/join-us' },
                { label: 'Administrator Portal', path: '/admin' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.path)}
                    className="text-slate-400 hover:text-[#fbbf24] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                <span>District Secretariat, Lions Bhavan, Rayagada, Odisha 765001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+911234567890" className="hover:text-[#fbbf24] transition-colors">
                  +91 1234567890
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info@lions322c4.org" className="hover:text-[#fbbf24] transition-colors">
                  info@lions322c4.org
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <div className="flex items-center gap-3 text-slate-400">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="p-2 bg-white/10 text-white rounded-full hover:bg-[#f59e0b] hover:text-[#07152b] transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="p-2 bg-white/10 text-white rounded-full hover:bg-[#f59e0b] hover:text-[#07152b] transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-2 bg-white/10 text-white rounded-full hover:bg-[#f59e0b] hover:text-[#07152b] transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="p-2 bg-white/10 text-white rounded-full hover:bg-[#f59e0b] hover:text-[#07152b] transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 bg-white/10 text-white rounded-full hover:bg-[#f59e0b] hover:text-[#07152b] transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Lions Clubs International District 322C4. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('/heritage-foundation')} className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('/traditions-code')} className="hover:text-slate-200 transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
