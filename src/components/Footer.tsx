import { Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="relative z-10 mt-8 px-4 pb-8 sm:px-6">
      <div className="glass-panel mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-[28px] px-6 py-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-white">
              {PROFILE.name}
            </span>
            <span className="text-slate-600">•</span>
            <span className="font-mono text-xs text-cyan-400">
              {PROFILE.altTagline}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite,
            Tailwind CSS & Framer Motion.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="liquid-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-200 hover:text-cyan-200"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="liquid-btn inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-200 hover:text-sky-200"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
