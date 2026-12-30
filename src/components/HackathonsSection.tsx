import { motion } from 'framer-motion';
import { Globe, Lightbulb, PlusCircle, Trophy, Users, Zap } from 'lucide-react';
import {
  INNOVATION_PILLARS,
  VERIFIED_ACHIEVEMENTS,
  type InnovationPillar,
} from '../data/hackathons';
import { SectionHeading } from './SectionHeading';

function PillarIcon({ name }: { name: InnovationPillar['icon'] }) {
  const cls = 'h-5 w-5';
  switch (name) {
    case 'trophy':
      return <Trophy className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
  }
}

export function HackathonsSection() {
  return (
    <section id="hackathons" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Hackathons & Innovation"
          title="Building Solutions. Competing With Ideas."
          description="I actively explore hackathons and innovation challenges where technology meets real-world problems. My focus is on developing creative software solutions, collaborating with teams, and pushing ideas beyond conventional approaches."
        />

        {/* Innovation pillars grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INNOVATION_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ delay: idx * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-[28px] p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="liquid-chip flex h-11 w-11 items-center justify-center rounded-full text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                    <PillarIcon name={pillar.icon} />
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Extensible verified achievements slot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel flex flex-col justify-between rounded-[28px] border-dashed border-white/25 p-6"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                <PlusCircle className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                Verified Log
              </h3>
              {VERIFIED_ACHIEVEMENTS.length === 0 ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  This timeline is intentionally kept authentic—verified hackathon
                  entries, milestones, and event recognitions will be added here as
                  they happen.
                </p>
              ) : (
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {VERIFIED_ACHIEVEMENTS.map((entry) => (
                    <li key={entry.id}>
                      <span className="font-semibold text-white">{entry.event}</span> —{' '}
                      {entry.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              src/data/hackathons.ts
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
