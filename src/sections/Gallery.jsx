'use client';
import { useEffect, useRef } from 'react';

const galleryItems = [
  { label: 'Innovation Lab', sub: 'AI & Robotics Research', accent: 'from-amber-500/30 to-orange-600/20', rows: 'lg:row-span-2', cols: 'lg:col-span-2', emoji: '🔬' },
  { label: 'Cultural Fest', sub: 'Annual celebrations', accent: 'from-pink-500/30 to-rose-600/20', rows: '', cols: '', emoji: '🎭' },
  { label: 'Sports Complex', sub: '12 acres of green', accent: 'from-emerald-500/30 to-green-600/20', rows: '', cols: '', emoji: '⚽' },
  { label: 'Lecture Hall', sub: '1000+ capacity', accent: 'from-sky-500/30 to-blue-600/20', rows: 'lg:row-span-2', cols: 'lg:col-span-2', emoji: '🏛️' },
  { label: 'Design Studio', sub: 'Creative workspace', accent: 'from-violet-500/30 to-purple-600/20', rows: 'lg:row-span-2', cols: '', emoji: '🎨' },
  { label: 'Startup Hub', sub: '50+ active startups', accent: 'from-amber-500/30 to-yellow-600/20', rows: '', cols: '', emoji: '🚀' },
  { label: 'Library & Media', sub: '2M+ digital resources', accent: 'from-teal-500/30 to-cyan-600/20', rows: '', cols: '', emoji: '📚' },
];

export default function Gallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.05 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#0E0E14] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 reveal">
          <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Campus Life</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Life at <span className="gradient-text">Nexus</span>
          </h2>
          <p className="text-white/40 font-light leading-relaxed">
            Beyond classrooms — a vibrant campus life that shapes well-rounded individuals.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px]">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`reveal group relative rounded-2xl overflow-hidden border border-white/[0.07] cursor-pointer ${item.rows} ${item.cols}`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              {/* BG */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} transition-opacity duration-300`} />
              <div className="absolute inset-0 bg-[#0B0B0F]/60 group-hover:bg-[#0B0B0F]/30 transition-all duration-300" />

              {/* Pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300 origin-top-left">
                  {item.emoji}
                </div>
                <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-white font-bold text-sm leading-tight">{item.label}</div>
                  <div className="text-white/50 text-xs mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.sub}
                  </div>
                </div>
              </div>

              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
