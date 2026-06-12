import { useSectionAnimation } from '../hooks/useScrollAnimation';
import { Github, ExternalLink, Database, BarChart3, Settings, Cpu } from 'lucide-react';

const projects = [
  {
    title: 'PetroManage',
    subtitle: 'Oil & Gas Asset Management System',
    period: 'Feb 2026',
    role: 'Full Stack Developer',
    description:
      'A centralized enterprise platform for tracking and managing oil & gas assets, with production management modules and analytics dashboards that visualize production trends to support maintenance planning.',
    points: [
      'Built centralized modules for asset tracking and production management.',
      'Implemented analytics dashboards to visualize production trends and support maintenance planning.',
    ],
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
    icon: Database,
    color: 'from-cyan-400 to-blue-500',
    highlight: true,
    features: [
      { icon: Database, label: 'Asset Tracking' },
      { icon: BarChart3, label: 'Analytics' },
      { icon: Settings, label: 'Production Mgmt' },
      { icon: Cpu, label: 'Maintenance' },
    ],
    github: '#',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export default function Projects() {
  const ref = useSectionAnimation();

  return (
    <section id="projects" ref={ref as React.RefObject<HTMLElement>} className="py-24 px-6 relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Projects
          </div>
          <h2 className="reveal text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="reveal delay-100 text-slate-500 mt-3 max-w-lg mx-auto">
            Production-grade projects built with modern technologies.
          </p>
        </div>

        {/* Project cards */}
        {projects.map((project) => (
          <div
            key={project.title}
            className="reveal group relative rounded-3xl overflow-hidden border border-white/6 hover:border-cyan-500/20 transition-all duration-500 hover:shadow-[0_0_60px_rgba(6,182,212,0.08)]"
          >
            <div className="grid lg:grid-cols-5">
              {/* Image */}
              <div className="lg:col-span-2 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020817] lg:block hidden" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020817] to-transparent lg:hidden block" />

                {/* Overlay badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                    {project.period}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-3 p-8 lg:p-10 glass flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                      <p className={`text-sm font-medium bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                        {project.subtitle}
                      </p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} p-0.5 flex-shrink-0`}>
                      <div className="w-full h-full rounded-xl bg-[#020817] flex items-center justify-center">
                        <project.icon size={20} className="text-cyan-400" />
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-slate-500 text-xs mb-4">
                    <span className="text-slate-600">Role:</span>
                    <span className="text-slate-400">{project.role}</span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Features grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {project.features.map((feat) => (
                      <div
                        key={feat.label}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-cyan-500/20 transition-colors text-center"
                      >
                        <feat.icon size={16} className="text-cyan-400" />
                        <span className="text-xs text-slate-500">{feat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-cyan-500/8 border border-cyan-500/20 text-cyan-400 text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 mt-6">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-slate-400 text-sm hover:border-white/20 hover:text-white transition-all duration-200"
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                  <a
                    href={project.github}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${project.color} text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105 transition-all duration-200`}
                  >
                    <ExternalLink size={15} />
                    View Project
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Coming soon card */}
        <div className="reveal mt-6 text-center py-16 rounded-3xl border border-dashed border-white/10 glass">
          <div className="text-4xl mb-4">🚀</div>
          <p className="text-slate-500 font-mono text-sm">More projects in progress...</p>
          <p className="text-slate-600 text-xs mt-2">Check back soon or reach out directly</p>
        </div>
      </div>
    </section>
  );
}
