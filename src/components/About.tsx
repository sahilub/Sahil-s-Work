import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { User, Zap, Target, Code } from 'lucide-react';

const highlights = [
  { icon: Code, label: 'Full Stack', desc: 'End-to-end development' },
  { icon: Zap, label: 'Java Expert', desc: 'Spring Boot & REST APIs' },
  { icon: Target, label: 'Agile', desc: 'Scrum & collaboration' },
  { icon: User, label: 'Clean Code', desc: 'Quality-first mindset' },
];

export default function About() {
  const ref = useSectionAnimation();

  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            About Me
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Crafting Digital{' '}
            <span className="text-gradient">Experiences</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-6">
            <p className="reveal text-slate-300 text-lg leading-relaxed">
              I'm a <span className="text-cyan-400 font-semibold">Full Stack Developer</span> currently
              at <span className="text-white font-semibold">Cognizant</span>, building enterprise-grade
              applications that power real businesses. I thrive at the intersection of
              robust backend systems and intuitive user interfaces.
            </p>
            <p className="reveal delay-100 text-slate-400 leading-relaxed">
              With a strong foundation in <span className="text-white">Java</span>,{' '}
              <span className="text-white">Spring Boot</span>, and modern frontend frameworks
              like <span className="text-white">React.js</span> and{' '}
              <span className="text-white">Angular</span>, I deliver end-to-end web solutions
              that are secure, scalable, and maintainable. I write clean code in Agile teams
              and consistently translate business requirements into technical reality.
            </p>
            <p className="reveal delay-200 text-slate-400 leading-relaxed">
              Beyond code, I founded and operated a{' '}
              <span className="text-cyan-400 font-medium">video editing agency</span> generating
              Rs. 35,000 in revenue, and participated in the{' '}
              <span className="text-white">NASA Hackathon</span> — proving I thrive on
              creative challenges beyond just engineering.
            </p>

            <div className="reveal delay-300 flex gap-4 pt-2">
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 text-cyan-400 font-semibold text-sm hover-underline"
              >
                See Experience →
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-slate-400 font-semibold text-sm hover:text-white transition-colors hover-underline"
              >
                Let's Connect →
              </a>
            </div>
          </div>

          {/* Highlights grid */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <div
                key={item.label}
                className={`reveal delay-${(i + 1) * 100} glass glass-hover rounded-2xl p-6 group`}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center mb-4 group-hover:border-cyan-400/40 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300">
                  <item.icon size={18} className="text-cyan-400" />
                </div>
                <div className="font-semibold text-white text-sm mb-1">{item.label}</div>
                <div className="text-slate-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
