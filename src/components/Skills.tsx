import { useSectionAnimation } from '../hooks/useScrollAnimation';

interface Skill {
  name: string;
  level: number;
  color: string;
}

const categories = [
  {
    title: 'Backend',
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'Java', level: 90, color: 'from-cyan-400 to-cyan-600' },
      { name: 'Spring Boot', level: 85, color: 'from-cyan-400 to-blue-500' },
      { name: 'REST APIs', level: 88, color: 'from-blue-400 to-blue-600' },
      { name: 'MySQL / SQL', level: 82, color: 'from-blue-400 to-indigo-500' },
    ],
  },
  {
    title: 'Frontend',
    color: 'from-blue-500 to-violet-500',
    skills: [
      { name: 'React.js', level: 87, color: 'from-cyan-300 to-cyan-500' },
      { name: 'Angular', level: 80, color: 'from-blue-400 to-blue-600' },
      { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-orange-400' },
      { name: 'HTML & CSS', level: 92, color: 'from-orange-400 to-red-400' },
    ],
  },
  {
    title: 'Tools & Practices',
    color: 'from-violet-500 to-pink-500',
    skills: [
      { name: 'Git & GitHub', level: 88, color: 'from-slate-300 to-slate-500' },
      { name: 'Agile / Scrum', level: 83, color: 'from-green-400 to-emerald-600' },
      { name: 'QGIS', level: 65, color: 'from-teal-400 to-teal-600' },
      { name: 'Linux / Shell', level: 70, color: 'from-yellow-300 to-yellow-500' },
    ],
  },
];

const techBadges = [
  'Java', 'Spring Boot', 'React.js', 'Angular', 'JavaScript',
  'TypeScript', 'HTML5', 'CSS3', 'MySQL', 'SQL', 'REST APIs',
  'Git', 'GitHub', 'Agile', 'Scrum', 'QGIS', 'Linux',
];

function SkillBar({ skill }: { skill: Skill }) {
  return (
    <div className="reveal space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-300">{skill.name}</span>
        <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`progress-bar h-full rounded-full bg-gradient-to-r ${skill.color}`}
          style={{ '--target-width': `${skill.level}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useSectionAnimation();

  return (
    <section id="skills" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Technical Skills
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            My <span className="text-gradient">Toolkit</span>
          </h2>
          <p className="reveal delay-100 text-slate-500 mt-3 max-w-xl mx-auto">
            Technologies I work with to build scalable, production-ready applications.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, ci) => (
            <div
              key={cat.title}
              className={`reveal delay-${(ci + 1) * 100} glass rounded-2xl p-6 group hover:border-white/10 transition-all duration-300`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-1 rounded-full bg-gradient-to-r ${cat.color}`} />
                <span className="font-semibold text-white">{cat.title}</span>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="reveal text-center">
          <p className="text-slate-600 text-xs font-mono uppercase tracking-widest mb-5">
            Also familiar with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {techBadges.map((tech, i) => (
              <span
                key={tech}
                className="reveal px-3 py-1.5 rounded-full border border-white/8 bg-white/3 text-slate-400 text-xs font-mono hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all duration-200 cursor-default"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
