import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sahilubale1052003@gmail.com',
    href: 'mailto:sahilubale1052003@gmail.com',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9172044176',
    href: 'tel:+919172044176',
    color: 'from-blue-400 to-violet-500',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pune, Maharashtra, India',
    href: '#',
    color: 'from-violet-400 to-pink-500',
  },
];

export default function Contact() {
  const ref = useSectionAnimation();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate send
    setTimeout(() => setStatus('sent'), 1500);
  };

  return (
    <section id="contact" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-gradient-to-t from-cyan-500/5 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Contact
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
          <p className="reveal delay-100 text-slate-500 mt-3 max-w-lg mx-auto">
            Open to exciting full-time roles, collaborations, and consulting opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div className="space-y-6">
            {contactInfo.map((info, i) => (
              <a
                key={info.label}
                href={info.href}
                className={`reveal delay-${i * 100} group flex items-center gap-5 p-5 glass rounded-2xl glass-hover`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} p-0.5 flex-shrink-0`}>
                  <div className="w-full h-full rounded-xl bg-[#020817] flex items-center justify-center">
                    <info.icon size={18} className="text-cyan-400" />
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 text-xs mb-0.5">{info.label}</div>
                  <div className="text-white font-medium text-sm group-hover:text-cyan-400 transition-colors">
                    {info.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="reveal delay-300 pt-4">
              <p className="text-slate-600 text-xs font-mono uppercase tracking-widest mb-4">
                Find me on
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Github, label: 'GitHub', href: 'https://github.com/sahilub' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahil-ubale/' },
                  { icon: Twitter, label: 'Twitter', href: 'https://x.com/SahilUxyz' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-xl glass border border-white/8 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-200"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal reveal-right">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <label className="block text-slate-400 text-xs font-mono uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/6 transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-mono uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/6 transition-all duration-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-mono uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-white/4 border border-white/8 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/6 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
              >
                {status === 'sending' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : status === 'sent' ? (
                  <>Message Sent!</>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              {status === 'sent' && (
                <p className="text-center text-emerald-400 text-sm">
                  Thanks! I'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}