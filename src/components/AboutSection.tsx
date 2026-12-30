import { motion } from 'framer-motion';
import { GraduationCap, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="More Than Just Code."
          description="Building a strong engineering foundation through curiosity, experimentation, and real-world problem solving."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Replaceable profile photo card + quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel group relative overflow-hidden rounded-[28px] p-3">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#04101d]">
                <img
                  src="/images/profile.jpg"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020b16]/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300">
                      {PROFILE.education.shortInstitution}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key info card */}
            <div className="glass-panel grid grid-cols-1 gap-3.5 rounded-[26px] p-5">
              <div className="flex items-start gap-3">
                <span className="liquid-chip mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-cyan-300">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Education
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    {PROFILE.education.degree}
                  </p>
                  <p className="text-xs text-slate-400">
                    {PROFILE.education.year} • {PROFILE.education.institution}
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/6" />

              <div className="flex items-start gap-3">
                <span className="liquid-chip mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sky-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio + focus pills + learning journey */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/8 pt-5">
                {[
                  { icon: ShieldCheck, label: 'Security-Minded' },
                  { icon: Sparkles, label: 'Curious Builder' },
                  { icon: GraduationCap, label: '1st Year CSE' },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="liquid-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-100"
                  >
                    <Icon className="h-3.5 w-3.5 text-cyan-400" />
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Visual learning journey timeline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  Learning Journey
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  In Progress
                </span>
              </div>

              <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-blue-500/35 before:to-violet-500/20">
                {PROFILE.learningJourney.map((step, idx) => (
                  <motion.div
                    key={step.phase}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: idx * 0.08, duration: 0.45 }}
                    className="relative pl-7"
                  >
                    <span className="absolute top-1.5 left-0 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-[#070a10] shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-cyan-400">
                        {step.phase}
                      </span>
                      <span className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                        {step.focus}
                      </span>
                    </div>
                    <h4 className="mt-1 font-display text-base font-semibold text-white">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
