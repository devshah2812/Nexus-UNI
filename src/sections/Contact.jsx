'use client';
import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const sectionRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 bg-[#0B0B0F] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_70%_60%,rgba(74,158,191,0.05)_0%,transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="reveal-left">
            <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">Get in Touch</div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Let's Build Your<br /><span className="gradient-text">Future Together</span>
            </h2>
            <p className="text-white/40 font-light leading-relaxed mb-10">
              Our admissions team is available 6 days a week to answer your questions and guide you through the application process.
            </p>

            <div className="space-y-5 mb-10">
              {[
                { icon: MapPin, label: 'Address', value: '42, University Avenue, Knowledge Park, Bengaluru, Karnataka 560001' },
                { icon: Phone, label: 'Phone', value: '+91 80 2345 6789 / +91 98765 43210' },
                { icon: Mail, label: 'Email', value: 'admissions@nexusuni.edu.in' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-400/20 transition-colors">
                    <item.icon className="w-4.5 h-4.5 text-amber-400" size={17} />
                  </div>
                  <div>
                    <div className="text-xs text-white/30 font-semibold uppercase tracking-wide mb-0.5">{item.label}</div>
                    <div className="text-sm text-white/60">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="glass-card rounded-2xl p-6 border border-white/[0.07]">
              <div className="text-sm font-semibold text-white mb-1">Get Admission Updates</div>
              <p className="text-xs text-white/40 mb-4">Subscribe for notifications on application deadlines, scholarship announcements, and events.</p>

              {submitted ? (
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  You're subscribed! We'll be in touch soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black flex items-center gap-1.5 text-sm font-semibold hover:from-amber-300 hover:to-amber-400 transition-all hover:-translate-y-0.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: contact form */}
          <div className="reveal-right delay-200">
            <div className="glass-card rounded-3xl p-8 border border-white/[0.07]">
              <h3 className="text-xl font-bold text-white mb-6">Send Us a Message</h3>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/40 font-medium block mb-1.5">First Name</label>
                    <input
                      type="text"
                      placeholder="Priya"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 font-medium block mb-1.5">Last Name</label>
                    <input
                      type="text"
                      placeholder="Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/40 font-medium block mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="priya@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs text-white/40 font-medium block mb-1.5">Program of Interest</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white/60 text-sm focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all appearance-none">
                    <option value="" className="bg-[#1a1a22]">Select a program</option>
                    <option className="bg-[#1a1a22]">B.Tech Engineering</option>
                    <option className="bg-[#1a1a22]">MBA Business Management</option>
                    <option className="bg-[#1a1a22]">B.Tech Computer Science</option>
                    <option className="bg-[#1a1a22]">BDes Design & Media</option>
                    <option className="bg-[#1a1a22]">B.Pharm Healthcare</option>
                    <option className="bg-[#1a1a22]">M.Tech AI & Data Science</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/40 font-medium block mb-1.5">Message</label>
                  <textarea
                    placeholder="Tell us about yourself and what you're looking for..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-amber-400/40 focus:bg-white/[0.08] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-sm hover:from-amber-300 hover:to-amber-400 transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/20 hover:-translate-y-0.5 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
