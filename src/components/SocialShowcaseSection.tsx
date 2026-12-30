import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  GitBranch,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticButton } from './MagneticButton';

export function SocialShowcaseSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2">
        {/* GitHub Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7 sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
                <Github className="h-4 w-4" />
                GitHub
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-400">
                @{PROFILE.socials.githubUsername}
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white">
              Explore My Code.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Every project is an opportunity to learn, build, experiment, and improve.
            </p>

            {/* Minimal terminal-style code visual (no fabricated stats) */}
            <div className="liquid-tile mt-6 overflow-hidden rounded-2xl p-4 font-mono text-xs leading-relaxed">
              <div className="mb-3 flex items-center gap-2 border-b border-white/6 pb-2 text-slate-500">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>git remote -v</span>
              </div>
              <p className="text-slate-400">
                <span className="text-cyan-400">origin</span>{' '}
                <span className="break-all text-slate-300">
                  {PROFILE.socials.github}
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-slate-500">
                <GitBranch className="h-3.5 w-3.5 text-violet-400" />
                <span>Building in public • learning every commit</span>
              </p>
            </div>
          </div>

          <div className="mt-7">
            <MagneticButton
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-cyan-200 hover:text-white"
            >
              <Github className="h-4 w-4" />
              Visit My GitHub
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>

        {/* LinkedIn Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7 sm:p-8"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blue-400">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-400">
                Open to connect
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white">
              Let&apos;s Connect Professionally.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Always glad to connect with fellow students, developers, mentors, and
              hackathon teammates.
            </p>

            {/* Clean profile summary card */}
            <div className="liquid-tile mt-6 rounded-2xl p-4">
              <div className="flex items-center gap-3.5">
                <div className="liquid-chip flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1.5">
                  <img
                    src="/images/dm-logo.png"
                    alt="DM Logo"
                    className="h-full w-full object-contain mix-blend-screen"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    Aspiring Software Developer • Cybersecurity Enthusiast
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 border-t border-white/6 pt-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
                  {PROFILE.education.shortInstitution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  Tamil Nadu, India
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <MagneticButton
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
            >
              <Linkedin className="h-4 w-4" />
              Connect on LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
