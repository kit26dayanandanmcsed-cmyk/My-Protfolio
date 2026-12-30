import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { HeroVisual } from './HeroVisual';
import { MagneticButton } from './MagneticButton';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center py-16 lg:py-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left column */}
        <div className="flex flex-col items-start lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-chip mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" />
            <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-cyan-200 sm:text-[11px]">
              {PROFILE.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-text-shadow font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4rem]"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
              {PROFILE.firstName}.
            </span>
          </motion.h1>

          {/* Animated rotating role headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex min-h-[2.6rem] items-center overflow-hidden sm:min-h-[3.2rem]"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="glass-text-shadow font-display text-2xl font-semibold tracking-tight text-cyan-300 sm:text-3xl lg:text-[2.1rem]"
              >
                {PROFILE.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-text-shadow mt-5 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.32, duration: 0.6 }}
            className="mt-3 font-mono text-xs tracking-wide text-slate-500"
          >
            &ldquo;{PROFILE.tagline}&rdquo;
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="liquid-btn-primary group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('contact')}
              className="liquid-btn group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Let&apos;s Connect
              <ArrowDownRight className="h-4 w-4 text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Dayanandan's GitHub profile"
              className="liquid-btn inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-200 hover:text-cyan-200"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Dayanandan's LinkedIn profile"
              className="liquid-btn inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-200 hover:text-sky-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <span className="ml-2 h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
              {PROFILE.education.shortInstitution}
            </span>
          </motion.div>
        </div>

        {/* Right column visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-cyan-400 md:flex"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/15 p-1">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-cyan-400"
          />
        </span>
      </motion.button>
    </section>
  );
}
