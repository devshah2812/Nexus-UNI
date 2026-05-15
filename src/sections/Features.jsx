'use client';
import { useEffect, useRef } from 'react';
import { Zap, Globe, Briefcase, Users, FlaskConical, Rocket } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Industry-Focused Curriculum',
    desc: 'Syllabi co-designed with Fortune 500 companies, refreshed every semester to stay ahead of market trends.',
    accent: 'amber',
  },
  {
    icon: Globe,
    title: 'Global Certification',
    desc: 'Dual degrees and certifications from MIT, Stanford, and Cambridge partner programs.',
    accent: 'sky',
  },
  {
    icon: Briefcase,
    title: 'Internship Opportunities',
    desc: 'Guaranteed internships with 200+ partner companies. Earn while you learn with real project exposure.',
    accent: 'emerald',
  },
  {
    icon: Users,
    title: 'Expert Mentors',
    desc: '320+ faculty with Ph.Ds from top global institutions. Average 18 years of industry experience.',
    accent: 'violet',
  },
  {
    icon: FlaskConical,
    title: 'Modern Labs & Facilities',
    desc: '25 specialized labs including AI research center, biotech lab, and an industry-grade design studio.',
    accent: 'pink',
  },
  {
    icon: Rocket,
    title: 'Career Support',
    desc: 'Dedicated career coaches, resume workshops, mock interviews, and direct placement drives.',
    accent: 'orange',
  },
];

const accentMap = {
  amber:   { bg: 'bg-amber-500/10',   border: 'group-hover:border-amber-500/30',   text: 'text-amber-400',   glow: 'group-hover:shadow-amber-500/10' },
  sky:     { bg: 'bg-sky-500/10',     border: 'group-hover:border-sky-500/30',     text: 'text-sky-400',     glow: 'group-hover:shadow-sky-500/10' },
  emerald: { bg: 'bg-emerald-500/10', border: 'group-hover:border-emerald-500/30', text: 'text-emerald-400', glow: 'group-hover:shadow-emerald-500/10' },
  violet:  { bg: 'bg-violet-500/10',  border: 'group-hover:border-violet-500/30',  text: 'text-violet-400',  glow: 'group-hover:shadow-violet-500/10' },
  pink:    { bg: 'bg-pink-500/10',    border: 'group-hover:border-pink-500/30',    text: 'text-pink-400',    glow: 'group-hover:shadow-pink-500/10' },
  orange:  { bg: 'bg-orange-500/10',  border: 'group-hover:border-orange-500/30',  text: 'text-orange-400',  glow: 'group-hover:shadow-orange-500/10' },
};

export default function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-[#0E0E14] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_50%,rgba(74,158,191,0.05)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div className="reveal">
            <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Why Nexus</div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              Every Advantage<br />You <span className="gradient-text">Deserve</span>
            </h2>
          </div>
          <div className="reveal delay-200">
            <p className="text-white/40 text-lg font-light leading-relaxed">
              We don't just prepare you for a job — we build the foundations of an exceptional career. Six pillars that set Nexus graduates apart.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="text-3xl font-bold gradient-text">95%</div>
              <div className="text-sm text-white/40">of alumni recommend<br />Nexus to peers</div>
              <div className="mx-2 w-px h-10 bg-white/10" />
              <div className="text-3xl font-bold gradient-text">₹8L</div>
              <div className="text-sm text-white/40">average starting<br />package (CTC)</div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat, i) => {
            const c = accentMap[feat.accent];
            return (
              <div
                key={i}
                className={`reveal group relative rounded-2xl border border-white/[0.07] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${c.border} ${c.glow}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className={`w-12 h-12 rounded-2xl ${c.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <feat.icon className={`w-6 h-6 ${c.text}`} />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feat.desc}</p>

                {/* Number badge */}
                <div className="absolute top-5 right-5 text-3xl font-bold text-white/[0.04] group-hover:text-white/[0.08] transition-colors font-mono">
                  0{i + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
