import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { Trophy, Rocket, Shield, BookOpen, Map, DollarSign } from 'lucide-react';

const achievements = [
  {
    icon: DollarSign,
    title: 'Video Editing Agency',
    desc: 'Founded and operated an agency generating Rs. 35,000 in revenue — proving entrepreneurial drive beyond code.',
    color: 'from-yellow-400 to-orange-500',
    bg: 'bg-yellow-500/8 border-yellow-500/20',
    badge: 'Entrepreneurship',
  },
  {
    icon: Rocket,
    title: 'NASA Space Apps Hackathon',
    desc: 'Participated in the prestigious NASA Space Apps Challenge hackathon (September 2024), tackling real-world space problems.',
    color: 'from-blue-400 to-cyan-500',
    bg: 'bg-blue-500/8 border-blue-500/20',
    badge: 'Hackathon',
  },
  {
    icon: Trophy,
    title: 'SunHack Hackathon',
    desc: 'Competed in SunHack Hackathon (October 2022), showcasing innovative problem-solving under pressure.',
    color: 'from-orange-400 to-red-500',
    bg: 'bg-orange-500/8 border-orange-500/20',
    badge: 'Hackathon',
  },
  {
    icon: Shield,
    title: 'Cyber Security Workshop',
    desc: 'Attended hands-on Cyber Security Workshop (January 2024), deepening knowledge in application security.',
    color: 'from-green-400 to-emerald-500',
    bg: 'bg-green-500/8 border-green-500/20',
    badge: 'Workshop',
  },
  {
    icon: BookOpen,
    title: 'Java Certification — IIT Bombay',
    desc: 'Completed the Java certification through the Spoken Tutorial project by IIT Bombay.',
    color: 'from-cyan-400 to-blue-500',
    bg: 'bg-cyan-500/8 border-cyan-500/20',
    badge: 'Certification',
  },
  {
    icon: Map,
    title: 'QGIS Certification',
    desc: 'Earned a QGIS (Quantum GIS) certification (March 2024), adding geospatial data analysis to the skill set.',
    color: 'from-teal-400 to-green-500',
    bg: 'bg-teal-500/8 border-teal-500/20',
    badge: 'Certification',
  },
];

export default function Achievements() {
  const ref = useSectionAnimation();

  return (
    <section id="achievements" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-yellow-500/4 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-cyan-500/4 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Achievements
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Certifications &{' '}
            <span className="text-gradient">Milestones</span>
          </h2>
          <p className="reveal delay-100 text-slate-500 mt-3 max-w-lg mx-auto">
            Beyond work — hackathons, certifications, and entrepreneurial ventures.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => (
            <div
              key={item.title}
              className={`reveal delay-${(i % 3) * 100} group glass rounded-2xl p-6 glass-hover border ${item.bg} hover:scale-[1.02] transition-all duration-300 relative overflow-hidden`}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="animate-shimmer absolute inset-0 rounded-2xl" />
              </div>

              <div className="relative">
                {/* Icon + Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} p-0.5`}>
                    <div className="w-full h-full rounded-xl bg-[#020817] flex items-center justify-center">
                      <item.icon size={18} className="text-white" style={{
                        background: `linear-gradient(135deg, ${item.color})`,
                        WebkitBackgroundClip: 'text',
                      }} />
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border bg-gradient-to-r ${item.color} bg-clip-text text-transparent border-current`}
                    style={{ borderColor: 'rgba(6,182,212,0.2)' }}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-bold text-white text-sm mb-2 leading-snug">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
