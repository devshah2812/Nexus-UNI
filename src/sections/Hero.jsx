'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Users, BookOpen, TrendingUp, Star, Sparkles } from 'lucide-react';

const stats = [
  { icon: Users, value: '10K+', label: 'Students Enrolled' },
  { icon: BookOpen, value: '120+', label: 'Courses Offered' },
  { icon: TrendingUp, value: '95%', label: 'Placement Rate' },
];

const floatCards = [
  { icon: '🏆', title: 'Top Ranked', sub: '#1 Innovation University', color: 'from-amber-500/20 to-amber-600/10', delay: 0 },
  { icon: '🌍', title: 'Global Alumni', sub: '50+ Countries', color: 'from-blue-500/20 to-blue-600/10', delay: 0.5 },
  { icon: '🎓', title: 'Graduation Rate', sub: '98.2% Success', color: 'from-emerald-500/20 to-emerald-600/10', delay: 1 },
];

export default function Hero() {
  const particlesRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,160,74,${p.alpha})`;
        ctx.fill();
      });

      // Draw connecting lines
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(200,160,74,${0.06 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0B0B0F]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(200,160,74,0.1)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_10%_80%,rgba(74,158,191,0.06)_0%,transparent_60%)]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Particles canvas */}
      <canvas ref={particlesRef} className="absolute inset-0 w-full h-full" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <div className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/20 mb-6 text-amber-400 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ranked #1 in Innovation 2024–25</span>
              <Star className="w-3 h-3 fill-amber-400" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              Shape Your{' '}
              <span className="block gradient-text">Future With</span>
              <span className="block">World‑Class</span>
              <span className="block text-white/90">Education</span>
            </h1>

            <p className="text-lg text-white/50 leading-relaxed max-w-lg mb-8 font-light">
              Join 10,000+ students building extraordinary careers. Industry-aligned programs, expert mentors, and global opportunities await you at Nexus University.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-12">
              <button
                onClick={() => scrollTo('#programs')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/20 hover:-translate-y-0.5 active:scale-95"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass border border-white/10 text-white font-semibold text-sm hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <Play className="w-4 h-4 text-amber-400" />
                Book Consultation
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              {stats.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-4.5 h-4.5 text-amber-400" size={18} />
                  </div>
                  <div>
                    <div className="text-xl font-bold gradient-text leading-none">{s.value}</div>
                    <div className="text-xs text-white/40 mt-0.5">{s.label}</div>
                  </div>
                  {i < stats.length - 1 && <div className="w-px h-8 bg-white/10 ml-3" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Main card */}
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl border border-amber-400/10 animate-spin-slow scale-110" />
              <div className="absolute inset-0 rounded-3xl border border-amber-400/5 scale-125" style={{ animationDelay: '3s', animation: 'spin-slow 40s linear infinite reverse' }} />

              {/* Hero visual card */}
              <div className="relative rounded-3xl overflow-hidden glass border border-white/10 aspect-[4/5]">
                {/* SVG illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 400 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    {/* Background gradient */}
                    <defs>
                      <radialGradient id="bg-grad" cx="50%" cy="40%" r="60%">
                        <stop offset="0%" stopColor="#C8A04A" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#0B0B0F" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#C8A04A" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#C8A04A" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="400" height="500" fill="url(#bg-grad)" />

                    {/* Campus building silhouette */}
                    <g opacity="0.15">
                      <rect x="60" y="280" width="280" height="180" fill="#C8A04A" rx="4" />
                      <rect x="80" y="240" width="240" height="60" fill="#C8A04A" rx="4" />
                      <rect x="120" y="200" width="160" height="60" fill="#C8A04A" rx="4" />
                      <rect x="160" y="140" width="80" height="80" fill="#C8A04A" rx="4" />
                      <rect x="185" y="100" width="30" height="60" fill="#C8A04A" rx="2" />
                    </g>

                    {/* Glowing orb */}
                    <circle cx="200" cy="200" r="80" fill="url(#glow)" opacity="0.6" />
                    <circle cx="200" cy="200" r="50" fill="none" stroke="#C8A04A" strokeWidth="0.5" opacity="0.3" />
                    <circle cx="200" cy="200" r="30" fill="none" stroke="#C8A04A" strokeWidth="0.5" opacity="0.5" />

                    {/* Graduation cap icon */}
                    <g transform="translate(165,170)">
                      <polygon points="35,0 70,18 35,36 0,18" fill="#C8A04A" opacity="0.9" />
                      <polygon points="15,24 15,42 35,50 55,42 55,24" fill="#C8A04A" opacity="0.6" />
                      <line x1="70" y1="18" x2="70" y2="36" stroke="#C8A04A" strokeWidth="2" opacity="0.7" />
                      <circle cx="70" cy="38" r="3" fill="#C8A04A" opacity="0.7" />
                    </g>

                    {/* Orbit dots */}
                    {[
                      { cx: 290, cy: 200, r: 4, opacity: 0.6 },
                      { cx: 245.98, cy: 278.97, r: 2.5, opacity: 0.3 },
                      { cx: 157.02, cy: 278.97, r: 4, opacity: 0.6 },
                      { cx: 110, cy: 200, r: 2.5, opacity: 0.3 },
                      { cx: 157.02, cy: 121.03, r: 4, opacity: 0.6 },
                      { cx: 245.98, cy: 121.03, r: 2.5, opacity: 0.3 },
                    ].map((dot, i) => (
                      <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#C8A04A" opacity={dot.opacity} />
                    ))}

                    {/* Floating text elements */}
                    <g opacity="0.6">
                      <rect x="40" y="100" width="100" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                      <text x="90" y="121" textAnchor="middle" fill="#C8A04A" fontSize="10" fontFamily="sans-serif" fontWeight="600">STEM Programs</text>

                      <rect x="260" y="120" width="110" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                      <text x="315" y="141" textAnchor="middle" fill="#6BC4D4" fontSize="10" fontFamily="sans-serif" fontWeight="600">Global Network</text>

                      <rect x="50" y="360" width="120" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                      <text x="110" y="381" textAnchor="middle" fill="#86EFAC" fontSize="10" fontFamily="sans-serif" fontWeight="600">100% Scholarships</text>

                      <rect x="245" y="370" width="110" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                      <text x="300" y="391" textAnchor="middle" fill="#C8A04A" fontSize="10" fontFamily="sans-serif" fontWeight="600">Industry Ready</text>
                    </g>

                    {/* Bottom bar */}
                    <rect x="0" y="440" width="400" height="60" fill="rgba(200,160,74,0.05)" />
                    <text x="200" y="465" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="sans-serif">NEXUS UNIVERSITY · EST. 1998</text>
                    <text x="200" y="485" textAnchor="middle" fill="rgba(200,160,74,0.6)" fontSize="12" fontFamily="sans-serif" fontWeight="600">Shaping Tomorrow's Leaders</text>
                  </svg>
                </div>
              </div>

              {/* Float cards */}
              {floatCards.map((card, i) => (
                <div
                  key={i}
                  className={`absolute glass border border-white/10 rounded-2xl p-3 flex items-center gap-3 ${
                    i === 0 ? '-top-4 -right-4 sm:-right-8' :
                    i === 1 ? 'bottom-16 -left-4 sm:-left-10' :
                    'top-1/2 -right-2 sm:-right-8'
                  } ${i === 0 ? 'animate-float' : i === 1 ? 'animate-float-1' : 'animate-float-2'}`}
                  style={{ animationDelay: `${card.delay}s` }}
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-lg flex-shrink-0`}>
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white whitespace-nowrap">{card.title}</div>
                    <div className="text-xs text-white/40 whitespace-nowrap">{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
