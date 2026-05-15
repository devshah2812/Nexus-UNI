'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.2 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#0E0E14] relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-amber-400/8 blur-[100px] rounded-full" />
      <div className="absolute -bottom-20 left-1/4 w-[400px] h-[300px] bg-sky-400/5 blur-[80px] rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main CTA card */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-400/10 reveal">
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/8 via-transparent to-sky-400/5" />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative p-12 sm:p-16 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-400/20 mb-8 text-amber-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              Admissions Open 2025–26
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              Start Your Journey<br />
              <span className="gradient-text">Today</span>
            </h2>

            <p className="text-white/50 text-lg font-light max-w-xl mx-auto mb-10 leading-relaxed">
              Join 10,000+ students who chose Nexus and built careers they're proud of. Applications close soon — don't miss your chance.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-base hover:from-amber-300 hover:to-amber-400 transition-all duration-200 hover:shadow-2xl hover:shadow-amber-500/30 hover:-translate-y-1 active:scale-95">
                Apply for Admission
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 px-8 py-4 rounded-xl glass border border-white/10 text-white/80 font-semibold text-base hover:bg-white/[0.08] hover:text-white transition-all duration-200 hover:-translate-y-1">
                Download Prospectus
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 justify-center items-center">
              {[
                { value: '10,000+', label: 'Happy Students' },
                { value: '₹52 LPA', label: 'Highest Package' },
                { value: '200+', label: 'Recruiting Companies' },
                { value: 'A++', label: 'NAAC Rating' },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl font-bold gradient-text">{s.value}</div>
                  <div className="text-xs text-white/30 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
