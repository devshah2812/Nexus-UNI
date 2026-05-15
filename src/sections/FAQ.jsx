'use client';
import { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What are the eligibility criteria for undergraduate programs?',
    a: 'For B.Tech programs, candidates must have completed 10+2 with Physics, Chemistry, and Mathematics with a minimum of 60% marks. For BBA and BDes, 10+2 in any stream with 55% is required. Admission is based on entrance exam scores (JEE/CUET) or our own Nexus Entrance Test (NET).',
  },
  {
    q: 'Does Nexus University offer scholarships?',
    a: 'Yes! We offer merit-based scholarships (up to 100% tuition waiver), need-based financial aid, sports scholarships, and special scholarships for students from rural backgrounds. Over ₹8 crores in scholarships are awarded every academic year.',
  },
  {
    q: 'What is the average placement package?',
    a: 'The average CTC for the 2023–24 batch was ₹8.4 LPA. The highest package offered was ₹52 LPA by an international tech firm. Over 95% of eligible students received placement offers before graduation.',
  },
  {
    q: 'Are hostel and accommodation facilities available?',
    a: 'Yes, fully furnished air-conditioned hostels are available for both male and female students. Facilities include high-speed Wi-Fi, 24/7 security, gym, cafeteria, and recreational areas. Hostel allocation is done on a first-come basis.',
  },
  {
    q: 'Does Nexus have international collaborations?',
    a: 'Nexus has active MoUs with 35+ universities in the US, UK, Germany, Canada, and Australia. Students can opt for semester exchanges, joint degrees, and international internships. Faculty exchange programs are also available.',
  },
  {
    q: 'What online or hybrid learning options are available?',
    a: 'We offer fully online postgraduate diplomas in Data Science, Business Analytics, and Digital Marketing. All on-campus courses are supplemented with our LMS platform featuring recorded lectures, live sessions, and interactive assignments.',
  },
];

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`border border-white/[0.07] rounded-xl overflow-hidden transition-all duration-200 ${open ? 'border-amber-400/20 bg-amber-400/[0.02]' : 'hover:border-white/10'}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className={`text-sm font-medium transition-colors ${open ? 'text-white' : 'text-white/70'}`}>
          <span className="text-amber-400/50 font-mono text-xs mr-2">0{index + 1}</span>
          {q}
        </span>
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 ${open ? 'bg-amber-400/20 text-amber-400' : 'bg-white/5 text-white/40'}`}>
          {open ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        </div>
      </button>

      <div className={`accordion-content ${open ? 'open' : ''}`}>
        <p className="px-5 pb-5 text-sm text-white/40 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#0B0B0F] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">FAQ</div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Questions <span className="gradient-text">Answered</span>
          </h2>
          <p className="text-white/40 font-light">Everything you need to know before joining.</p>
        </div>

        <div className="space-y-3 reveal delay-200">
          {faqs.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
