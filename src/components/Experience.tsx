import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Developer',
    company: 'Cognizant',
    period: 'Nov 2025 – Present',
    type: 'Full-Time',
    color: 'from-cyan-400 to-blue-500',
    current: true,
    points: [
      'Design, develop, and maintain robust full-stack enterprise applications utilizing Java, Spring Boot, and modern frontend frameworks (React.js/Angular).',
      'Develop secure RESTful APIs and seamlessly integrate them with relational databases to ensure high performance and data integrity.',
      'Collaborate with cross-functional teams to translate business requirements into technical solutions while adhering to strict security and code quality standards.',
    ],
    skills: ['Java', 'Spring Boot', 'React.js', 'Angular', 'REST APIs', 'MySQL'],
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Emerging Technology',
    period: 'Dec 2023 – Jan 2024',
    type: 'Internship',
    color: 'from-blue-400 to-violet-500',
    current: false,
    points: [
      'Developed web applications with backend APIs and database integrations.',
      'Contributed to feature development, debugging, and performance improvements in a collaborative team environment.',
    ],
    skills: ['Web Development', 'APIs', 'Databases', 'Debugging'],
  },
  {
    role: 'Front-end Web Developer Intern',
    company: 'IntersElite',
    period: 'Aug 2023 – Oct 2023',
    type: 'Internship',
    color: 'from-violet-400 to-pink-500',
    current: false,
    points: [
      'Developed responsive web interfaces using HTML, CSS, and JavaScript.',
      'Collaborated with the design team to implement dynamic UI/UX features.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'UI/UX', 'Responsive Design'],
  },
];

export default function Experience() {
  const ref = useSectionAnimation();

  return (
    <section id="experience" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Experience
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Work <span className="text-gradient">History</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/60 via-blue-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <div key={exp.company} className={`reveal delay-${i * 150} relative flex gap-6 md:gap-10 group`}>
                {/* Timeline dot */}
                <div className="relative flex-shrink-0 mt-1">
                  <div
                    className={`relative w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br ${exp.color} p-0.5 flex-shrink-0 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300`}
                  >
                    <div className="w-full h-full rounded-full bg-[#020817] flex items-center justify-center">
                      <Briefcase size={18} className="text-cyan-400" />
                    </div>
                    {exp.current && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-[#020817] animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 glass rounded-2xl p-6 glass-hover">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-white text-lg">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                            Current
                          </span>
                        )}
                      </div>
                      <p className={`font-semibold text-sm bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                        <Calendar size={12} />
                        {exp.period}
                      </div>
                      <div className="mt-1 px-2 py-0.5 rounded-full border border-white/8 text-slate-500 text-xs">
                        {exp.type}
                      </div>
                    </div>
                  </div>

                  {/* Points */}
                  <ul className="space-y-2 mb-4">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="mt-2 w-1 h-1 rounded-full bg-cyan-400 flex-shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-white/4 border border-white/6 text-slate-400 text-xs font-mono hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
