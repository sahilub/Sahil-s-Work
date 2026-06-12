import { Code2, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6 relative">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all duration-300">
            <Code2 size={13} className="text-white" />
          </div>
          <span className="font-mono font-semibold text-slate-400 text-sm">
            sahil<span className="text-cyan-400">.</span>dev
          </span>
        </a>

        {/* Copyright */}
        <p className="text-slate-600 text-xs flex items-center gap-1.5">
          Built with <Heart size={11} className="text-red-400" /> by Sahil Ubale · 2026
        </p>

        {/* Back to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-9 h-9 rounded-xl glass border border-white/8 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200"
          aria-label="Back to top"
        >
          <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
