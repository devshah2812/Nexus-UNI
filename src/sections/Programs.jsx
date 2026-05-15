'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Cpu, Briefcase, Monitor, Palette, HeartPulse, Brain } from 'lucide-react';

const programs = [
  {
    icon: Cpu,
    title: 'Engineering',
    desc: 'Mechanical, Civil, Electrical, Chemical — forge the infrastructure of tomorrow.',
    tags: ['4 Years', 'B.Tech / M.Tech'],
    color: 'from-orange-500/20 to-orange-600/5',
    border: 'group-hover:border-orange-500/30',
    accent: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
  {
    icon: Briefcase,
    title: 'Business Management',
    desc: 'MBA programs shaped by global industry leaders and real-world case studies.',
    tags: ['2 Years', 'MBA / BBA'],
    color: 'from-amber-500/20 to-amber-600/5',
    border: 'group-hover:border-amber-500/30',
    accent: 'text-amber-400',
    bg: 'bg-amber-500/10',
  },
  {
    icon: Monitor,
    title: 'Computer Science',
    desc: 'Full-stack development, cloud, cybersecurity, and software engineering.',
    tags: ['4 Years', 'B.Tech / M.Sc'],
    color: 'from-blue-500/20 to-blue-600/5',
    border: 'group-hover:border-blue-500/30',
    accent: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Palette,
    title: 'Design & Media',
    desc: 'UI/UX, motion design, film production, and creative communication.',
    tags: ['3 Years', 'BDes / MDes'],
    color: 'from-pink-500/20 to-pink-600/5',
    border: 'group-hover:border-pink-500/30',
    accent: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare',
    desc: 'Pharmacy, biotechnology, public health, and biomedical sciences.',
    tags: ['4–5 Years', 'B.Pharm / M.Sc'],
    color: 'from-emerald-500/20 to-emerald-600/5',
    border: 'group-hover:border-emerald-500/30',
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: Brain,
    title: 'AI & Data Science',
    desc: 'Machine learning, NLP, computer vision, and data engineering at scale.',
    tags: ['2–4 Years', 'B.Tech / M.Tech'],
    color: 'from-violet-500/20 to-violet-600/5',
    border: 'group-hover:border-violet-500/30',
    accent: 'text-violet-400',
    bg: 'bg-violet-500/10',
  },
];

export default function Programs() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="programs" ref={sectionRef} className="py-24 bg-[#0B0B0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(200,160,74,0.06)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Academic Programs</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Find Your <span className="gradient-text">Perfect</span> Program
          </h2>
          <p className="text-white/40 text-lg font-light leading-relaxed">
            120+ programs designed in collaboration with industry leaders. From foundational degrees to specialized master's programs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {programs.map((prog, i) => (
            <div
              key={i}
              className={`reveal group relative rounded-2xl border border-white/[0.07] overflow-hidden cursor-pointer transition-all duration-300 bg-[#0B0B0F] hover:-translate-y-1 hover:border-white/20 hover:bg-white/5 hover:shadow-2xl ${prog.border}`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="relative z-10 p-6">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl ${prog.bg} border border-white/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <prog.icon className={`w-6 h-6 ${prog.accent}`} />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">{prog.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed mb-5">{prog.desc}</p>

                {/* Tags */}
                <div className="flex gap-2 mb-5">
                  {prog.tags.map((tag, j) => (
                    <span key={j} className="text-xs px-2.5 py-1 rounded-full glass border border-white/10 text-white/50">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className={`flex items-center gap-1.5 text-sm font-semibold ${prog.accent}`}>
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal">
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-white/70 text-sm font-medium hover:text-white hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5">
            View All 120+ Programs
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </section>
  );
}
