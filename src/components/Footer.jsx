'use client';
import { GraduationCap, Globe, Share2, ExternalLink, Link2, MessageSquareShare } from 'lucide-react';

const links = {
  'Quick Links': ['Home', 'About Us', 'Programs', 'Features', 'Campus Life', 'Contact'],
  'Programs': ['Engineering', 'Business MBA', 'Computer Science', 'Design & Media', 'Healthcare', 'AI & Data Science'],
  'Support': ['Admissions', 'Scholarships', 'Student Portal', 'Career Center', 'Alumni Network', 'Press & Media'],
};

const socials = [
  { icon: MessageSquareShare, label: 'X / Twitter', href: '#' },
  { icon: Link2, label: 'LinkedIn', href: '#' },
  { icon: Globe, label: 'Instagram', href: '#' },
  { icon: Share2, label: 'YouTube', href: '#' },
  { icon: ExternalLink, label: 'Facebook', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#080810] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold">
                Nexus<span className="gradient-text">Uni</span>
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed max-w-xs mb-6">
              Shaping tomorrow's leaders through world-class education, cutting-edge research, and global opportunities since 1998.
            </p>

            {/* Accreditation badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['NAAC A++', 'UGC', 'AICTE', 'NBA'].map((badge) => (
                <span key={badge} className="text-xs px-2.5 py-1 rounded-lg glass border border-amber-400/20 text-amber-400/70 font-medium">
                  {badge}
                </span>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center text-white/40 hover:text-amber-400 hover:border-amber-400/20 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/30 hover:text-amber-400 transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} Nexus University. All rights reserved. Accredited by NAAC with A++ Grade.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Accessibility'].map((item) => (
              <a key={item} href="#" className="text-xs text-white/20 hover:text-white/50 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
