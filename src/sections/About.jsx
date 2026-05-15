'use client';
import { useEffect, useRef } from 'react';
import { CheckCircle2, Award, Globe2, Users2 } from 'lucide-react';

const highlights = [
  'NAAC A++ accredited with international recognition',
  'Partnerships with 200+ leading global corporations',
  'State-of-the-art innovation labs & research centers',
  'Dedicated career services with 95% placement assurance',
  'Flexible learning: on-campus, hybrid & online modes',
];

const counters = [
  { icon: Award, value: 25, suffix: '+', label: 'Years of Excellence' },
  { icon: Globe2, value: 48, suffix: '', label: 'International Students (Countries)' },
  { icon: Users2, value: 320, suffix: '+', label: 'Expert Faculty Members' },
];

function CounterItem({ icon: Icon, value, suffix, label }) {
  const spanRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let count = 0;
          const step = value / 60;
          const timer = setInterval(() => {
            count += step;
            if (count >= value) { count = value; clearInterval(timer); }
            el.textContent = Math.floor(count).toString();
          }, 25);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="glass-card rounded-2xl p-5 text-center group">
      <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-amber-400/20 transition-colors">
        <Icon className="w-5 h-5 text-amber-400" />
      </div>
      <div className="text-3xl font-bold gradient-text leading-none">
        <span ref={spanRef}>0</span>{suffix}
      </div>
      <div className="text-xs text-white/40 mt-1.5 font-medium leading-tight">{label}</div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const targets = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right') || [];
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-[#0E0E14] relative overflow-hidden">
      {/* Subtle bg */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-400/3 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: visual */}
          <div className="relative h-[520px] reveal-left">
            {/* Main block */}
            <div className="absolute left-0 top-0 w-[65%] h-[72%] rounded-3xl overflow-hidden glass border border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-amber-900/30 via-amber-700/10 to-transparent flex items-end p-6">
                <div>
                  <div className="text-xs text-amber-400/70 font-semibold uppercase tracking-widest mb-1">Est. 1998</div>
                  <div className="text-2xl font-bold text-white leading-tight">25 Years of<br />Academic Legacy</div>
                </div>
              </div>
            </div>

            {/* Secondary block */}
            <div className="absolute right-0 bottom-0 w-[55%] h-[58%] rounded-3xl overflow-hidden glass border border-white/10">
              <div className="w-full h-full bg-gradient-to-br from-blue-900/30 via-teal-700/10 to-transparent flex items-end p-6">
                <div>
                  <div className="text-xs text-sky-400/70 font-semibold uppercase tracking-widest mb-1">Global Network</div>
                  <div className="text-xl font-bold text-white leading-tight">48 Countries<br />Connected</div>
                </div>
              </div>
            </div>

            {/* Accent badge */}
            <div className="absolute right-[28%] top-[28%] glass border border-amber-400/20 rounded-2xl p-4 text-center shadow-2xl animate-float z-10">
              <div className="text-3xl font-bold gradient-text">A++</div>
              <div className="text-xs text-white/50 mt-1">NAAC Grade</div>
              <div className="flex gap-0.5 justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                ))}
              </div>
            </div>

            {/* Decorative dots */}
            <div className="absolute -bottom-4 left-[30%] w-20 h-20 opacity-20">
              <div className="grid grid-cols-4 gap-1.5">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-1 h-1 rounded-full bg-amber-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div className="reveal-right">
            <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">About Nexus</div>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight mb-4">
              Nurturing <span className="gradient-text">Brilliance</span>{' '}
              <br />Since 1998
            </h2>
            <div className="w-14 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mb-5" />
            <p className="text-white/50 text-lg leading-relaxed mb-6 font-light">
              Nexus University is a premier institution committed to transforming ambitious students into industry-ready professionals. Our holistic approach blends rigorous academics with real-world experience, global exposure, and cutting-edge research.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/60 reveal delay-100" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-400 flex-shrink-0 mt-0.5" size={17} />
                  {item}
                </li>
              ))}
            </ul>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-3">
              {counters.map((c, i) => (
                <CounterItem key={i} {...c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
