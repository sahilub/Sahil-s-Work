import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Github, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const TITLES = [
  'Full Stack Developer',
  'Java & Spring Boot Engineer',
  'React.js Developer',
  'Angular Specialist',
  'REST API Architect',
];

function Typewriter({ texts }: { texts: string[] }) {
  const [display, setDisplay] = useState('');
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pause' | 'deleting'>('typing');

  useEffect(() => {
    const current = texts[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (display.length < current.length) {
        timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), 70);
      } else {
        timeout = setTimeout(() => setPhase('pause'), 1800);
      }
    } else if (phase === 'pause') {
      timeout = setTimeout(() => setPhase('deleting'), 200);
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 40);
      } else {
        setIndex((i) => (i + 1) % texts.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timeout);
  }, [display, index, phase, texts]);

  return (
    <span className="text-cyan-400 font-mono">
      {display}
      <span className="animate-blink text-cyan-400">|</span>
    </span>
  );
}

interface Particle {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

function Particles() {
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 10,
      size: 1 + Math.random() * 2,
      opacity: 0.2 + Math.random() * 0.4,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `particle-drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Radial fade over grid */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, #020817 100%)',
        }}
      />
    </div>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated glow orbs
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const orbs = [
        { x: 0.2, y: 0.3, r: 280, color: '6,182,212', speed: 0.0008 },
        { x: 0.8, y: 0.6, r: 220, color: '59,130,246', speed: 0.0012 },
        { x: 0.5, y: 0.8, r: 180, color: '139,92,246', speed: 0.001 },
      ];

      orbs.forEach((orb, i) => {
        const x = (orb.x + Math.sin(t * orb.speed * 1000 + i) * 0.1) * canvas.width;
        const y = (orb.y + Math.cos(t * orb.speed * 1000 + i) * 0.08) * canvas.height;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, orb.r);
        grad.addColorStop(0, `rgba(${orb.color},0.12)`);
        grad.addColorStop(1, `rgba(${orb.color},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      t += 16;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at top, #0d1b2e 0%, #020817 60%)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <GridBackground />
      <Particles />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-mono mb-8"
          style={{ animation: 'slide-up 0.6s ease forwards' }}
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse-glow" />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-4 leading-none"
          style={{ animation: 'slide-up 0.7s ease 0.1s both' }}
        >
          Sahil{' '}
          <span className="text-gradient">Ubale</span>
        </h1>

        {/* Typewriter */}
        <div
          className="text-xl sm:text-2xl md:text-3xl font-light text-slate-300 mb-6 h-10"
          style={{ animation: 'slide-up 0.7s ease 0.2s both' }}
        >
          <Typewriter texts={TITLES} />
        </div>

        {/* Summary */}
        <p
          className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ animation: 'slide-up 0.7s ease 0.3s both' }}
        >
          Full Stack Developer at <span className="text-white font-medium">Cognizant</span>, building
          secure, scalable enterprise applications with Java, Spring Boot, React, and Angular.
        </p>

        {/* Contact info */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 mb-10"
          style={{ animation: 'slide-up 0.7s ease 0.35s both' }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-cyan-500" />
            Pune, Maharashtra
          </span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-cyan-500" />
            +91 9172044176
          </span>
          <a
            href="mailto:sahilubale1052003@gmail.com"
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
          >
            <Mail size={14} className="text-cyan-500" />
            sahilubale1052003@gmail.com
          </a>
        </div>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4"
          style={{ animation: 'slide-up 0.7s ease 0.4s both' }}
        >
          <a
            href="#contact"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-105 transition-all duration-300"
          >
            Get In Touch
            <Mail size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="#projects"
            className="group flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-slate-300 font-semibold hover:border-cyan-500/40 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            View Work
            <ExternalLink size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-cyan-400 transition-colors group"
        style={{ animation: 'slide-up 1s ease 0.8s both' }}
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </a>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020817] to-transparent pointer-events-none" />
    </section>
  );
}
