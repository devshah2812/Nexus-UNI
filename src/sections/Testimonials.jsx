'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    course: 'B.Tech Computer Science, 2023',
    company: 'SDE @ Google',
    avatar: 'PS',
    color: 'from-violet-500 to-violet-700',
    rating: 5,
    text: 'Nexus gave me far more than a degree — it gave me the confidence to compete globally. The placement team worked tirelessly, and I had 3 offers before my final semester ended. Landing Google was the culmination of four incredible years.',
  },
  {
    name: 'Arjun Mehta',
    course: 'MBA Business Analytics, 2022',
    company: 'Product Manager @ Microsoft',
    avatar: 'AM',
    color: 'from-sky-500 to-sky-700',
    rating: 5,
    text: 'The MBA curriculum here is unlike anything else. Real case studies, live projects with actual companies, and professors who\'ve built real businesses. My cohort pushed me harder than I ever pushed myself. Forever grateful.',
  },
  {
    name: 'Sneha Kapoor',
    course: 'M.Sc AI & Data Science, 2024',
    company: 'ML Engineer @ Amazon',
    avatar: 'SK',
    color: 'from-emerald-500 to-emerald-700',
    rating: 5,
    text: 'The AI lab at Nexus is world-class. I published two research papers during my master\'s, collaborated with faculty on NLP projects, and graduated with a portfolio that impressed every interviewer. The research culture here is exceptional.',
  },
  {
    name: 'Rahul Verma',
    course: 'BDes UX Design, 2023',
    company: 'Senior Designer @ Adobe',
    avatar: 'RV',
    color: 'from-amber-500 to-amber-700',
    rating: 5,
    text: 'As a design student, I was blown away by the creative freedom and industry mentorship. We designed for real clients, presented to real CEOs, and built portfolios that speak for themselves. Adobe recruited three of us from my batch!',
  },
  {
    name: 'Divya Nair',
    course: 'B.Pharm Biotechnology, 2022',
    company: 'Research Scientist @ Cipla',
    avatar: 'DN',
    color: 'from-pink-500 to-pink-700',
    rating: 5,
    text: 'The biotech lab access, the research funding, the connections with pharma companies — everything at Nexus is geared towards making you the best in your field. I developed three formulations during my final year that are now in clinical trials.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const go = (dir) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + dir + testimonials.length) % testimonials.length);
      setAnimating(false);
    }, 300);
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-[#0B0B0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_30%_50%,rgba(200,160,74,0.05)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 reveal">
          <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Student Stories</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Voices of <span className="gradient-text">Success</span>
          </h2>
          <p className="text-white/40 font-light">Real stories from Nexus alumni who are changing the world.</p>
        </div>

        <div className="grid lg:grid-cols-[1fr,2fr] gap-8 items-center max-w-5xl mx-auto reveal">
          {/* Left: avatar list */}
          <div className="flex lg:flex-col gap-3 justify-center overflow-x-auto pb-2 lg:pb-0">
            {testimonials.map((testimonial, i) => (
              <button
                key={i}
                onClick={() => { if (!animating) { setAnimating(true); setTimeout(() => { setCurrent(i); setAnimating(false); }, 300); }}}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 flex-shrink-0 ${
                  i === current
                    ? 'glass border border-amber-400/30 bg-amber-400/5'
                    : 'border border-transparent hover:border-white/10 hover:bg-white/[0.03]'
                }`}
              >
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {testimonial.avatar}
                </div>
                <div className="text-left hidden sm:block">
                  <div className={`text-sm font-semibold transition-colors ${i === current ? 'text-white' : 'text-white/50'}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-white/30">{testimonial.company}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Right: testimonial card */}
          <div className={`transition-all duration-300 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="glass-card rounded-3xl p-8 border border-white/[0.07] relative overflow-hidden">
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-16 h-16 text-amber-400 fill-amber-400" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>

              <p className="text-lg text-white/70 leading-relaxed mb-8 font-light italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-sm text-white/40">{t.course}</div>
                  <div className="text-xs text-amber-400/80 font-medium mt-0.5">{t.company}</div>
                </div>

                {/* Nav */}
                <div className="ml-auto flex gap-2">
                  <button
                    onClick={() => go(-1)}
                    className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => go(1)}
                    className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Progress dots */}
              <div className="flex gap-1.5 mt-6">
                {testimonials.map((_, i) => (
                  <div
                    key={i}
                    className={`h-0.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-8 bg-amber-400' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
