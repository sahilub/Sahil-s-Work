import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { GraduationCap, BookOpen, Award } from 'lucide-react';

const education = [
  {
    degree: 'B.E. Information Technology',
    institution: 'K.K. Wagh Institute of Engineering Education & Research',
    university: 'SPPU, Nashik',
    score: 'CGPA: 8.07',
    scoreType: 'cgpa',
    icon: GraduationCap,
    color: 'from-cyan-400 to-blue-500',
    highlight: true,
  },
  {
    degree: 'HSC (12th)',
    institution: 'Maharashtra State Board',
    university: '',
    score: '76.20%',
    scoreType: 'percent',
    icon: BookOpen,
    color: 'from-blue-400 to-violet-500',
    highlight: false,
  },
  {
    degree: 'SSC (10th)',
    institution: 'Maharashtra State Board',
    university: '',
    score: '64.20%',
    scoreType: 'percent',
    icon: Award,
    color: 'from-violet-400 to-pink-500',
    highlight: false,
  },
];

function GpaBar({ value, max = 10 }: { value: number; max?: number }) {
  const pct = (value / max) * 100;
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>Academic Performance</span>
        <span>{value}/{max}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="progress-bar h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
          style={{ '--target-width': `${pct}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

function PercentBar({ value }: { value: number }) {
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-slate-500 mb-1">
        <span>Score</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="progress-bar h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-500"
          style={{ '--target-width': `${value}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function Education() {
  const ref = useSectionAnimation();

  return (
    <section id="education" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Education
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <div
              key={edu.degree}
              className={`reveal delay-${i * 150} group glass rounded-2xl p-6 glass-hover relative overflow-hidden`}
            >
              {/* Glow accent */}
              {edu.highlight && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl" />
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} p-0.5 mb-5`}>
                <div className="w-full h-full rounded-xl bg-[#020817] flex items-center justify-center">
                  <edu.icon size={20} className="text-cyan-400" />
                </div>
              </div>

              {/* Score badge */}
              <div className={`inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r ${edu.color} text-white text-xs font-bold font-mono mb-3`}>
                {edu.score}
              </div>

              <h3 className="font-bold text-white text-base mb-1 leading-snug">{edu.degree}</h3>
              <p className="text-slate-400 text-sm">{edu.institution}</p>
              {edu.university && (
                <p className="text-slate-600 text-xs mt-0.5">{edu.university}</p>
              )}

              {/* Progress bar */}
              {edu.scoreType === 'cgpa' ? (
                <GpaBar value={8.07} />
              ) : (
                <PercentBar value={parseFloat(edu.score)} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
