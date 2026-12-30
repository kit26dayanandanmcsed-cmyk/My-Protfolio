import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AppWindow,
  Brain,
  Cloud,
  Gamepad2,
  Github,
  Laptop,
  Layers,
  Link2,
  Shield,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategoryKey, type SkillItem } from '../data/skills';
import { SectionHeading } from './SectionHeading';

function SkillIcon({ name }: { name: SkillItem['icon'] }) {
  const cls = 'h-4.5 w-4.5';
  switch (name) {
    case 'code':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.914 2C6.826 2 7.145 4.205 7.145 4.205l.006 2.286h4.854v.686H5.226S2 6.811 2 11.883c0 5.072 2.815 4.892 2.815 4.892h1.68v-2.354s-.09-2.815 2.77-2.815h4.769s2.681.043 2.681-2.592V4.643S17.122 2 11.914 2Zm-2.648 1.524a.864.864 0 1 1 0 1.728.864.864 0 0 1 0-1.728Z"
          />
          <path
            fill="#FFD43B"
            d="M12.086 22c5.088 0 4.769-2.205 4.769-2.205l-.006-2.286h-4.854v-.686h6.779S22 17.189 22 12.117c0-5.072-2.815-4.892-2.815-4.892h-1.68v2.354s.09 2.815-2.77 2.815H9.966s-2.681-.043-2.681 2.592v4.371S6.878 22 12.086 22Zm2.648-1.524a.864.864 0 1 1 0-1.728.864.864 0 0 1 0 1.728Z"
          />
        </svg>
      );
    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="#00599C" d="M12 2 3.34 7v10L12 22l8.66-5V7L12 2Z" />
          <path fill="#004482" d="M12 2v20l8.66-5V7L12 2Z" opacity="0.45" />
          <path
            fill="#FFFFFF"
            d="M12 7.2a4.8 4.8 0 1 0 4.16 7.2l-2.08-1.2a2.4 2.4 0 1 1 0-2.4l2.08-1.2A4.8 4.8 0 0 0 12 7.2Zm3.8 4.1h-1v-1h-1v1h-1v1h1v1h1v-1h1v-1Zm3.2 0h-1v-1h-1v1h-1v1h1v1h1v-1h1v-1Z"
          />
        </svg>
      );
    case 'layout':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.64 18.4L12 22l7.36-1.6L21 2H3Z" />
          <path fill="#EF652A" d="M12 3.5v16.9l5.96-1.3L19.35 3.5H12Z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.6l-.23-2.5H12V5.7H5.8l.63 7.3H12v-2.4Zm0 6.3-2.6-.7-.17-1.9H6.8l.32 3.7L12 19.4v-2.5Z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.4h2.97l-.28 3.1-2.69.8v2.5l4.88-1.4.67-7.4H12Zm0-4.9v2.4h5.72l.2-2.4H12Z"
          />
        </svg>
      );
    case 'palette':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.64 18.4L12 22l7.36-1.6L21 2H3Z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l5.96-1.3L19.35 3.5H12Z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H6.6l.22 2.4H12v-2.4Zm0-4.9H6.15l.22 2.4H12V5.7Zm0 11.2-2.6-.7-.17-1.9H6.8l.32 3.7L12 19.4v-2.5Z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.4h2.97l-.28 3.1-2.69.8v2.5l4.88-1.4.67-7.4H12Zm0-4.9v2.4h3.3l-.22 2.5H12v2.4h5.35l.45-4.9.2-2.4H12Z"
          />
        </svg>
      );
    case 'braces':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M13.2 17.5c.38.62.88 1.08 1.76 1.08.74 0 1.21-.37 1.21-.88 0-.61-.48-.83-1.3-1.19l-.45-.19c-1.29-.55-2.15-1.24-2.15-2.7 0-1.34 1.02-2.36 2.62-2.36 1.14 0 1.96.4 2.55 1.43l-1.4.9c-.31-.55-.64-.77-1.15-.77-.52 0-.86.33-.86.77 0 .54.34.76 1.11 1.09l.45.19c1.52.65 2.38 1.32 2.38 2.82 0 1.61-1.27 2.5-2.97 2.5-1.66 0-2.74-.79-3.27-1.83l1.47-.86Zm-5.73.17c.28.5.54.92 1.16.92.59 0 .97-.23.97-1.14V11.4h1.8v6.07c0 1.84-1.08 2.68-2.66 2.68-1.42 0-2.25-.74-2.67-1.62l1.4-.86Z"
          />
        </svg>
      );
    case 'smartphone':
      return <Smartphone className={cls} />;
    case 'server':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 3h6m-5 0v5.2L5.2 16.8A2.2 2.2 0 0 0 7.1 20h9.8a2.2 2.2 0 0 0 1.9-3.2L14 8.2V3"
          />
          <path
            fill="#38BDF8"
            opacity="0.85"
            d="M7.3 15.2h9.4l1.1 2a1.1 1.1 0 0 1-.96 1.6H7.16a1.1 1.1 0 0 1-.96-1.6l1.1-2Z"
          />
        </svg>
      );
    case 'layers':
      return <Layers className={cls} />;
    case 'laptop':
      return <Laptop className={cls} />;
    case 'github':
      return <Github className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'brain':
      return <Brain className={cls} />;
    case 'link':
      return <Link2 className={cls} />;
    case 'app':
      return <AppWindow className={cls} />;
    case 'gamepad':
      return <Gamepad2 className={cls} />;
  }
}

export function SkillsSection() {
  const [filter, setFilter] = useState<'all' | SkillCategoryKey>('all');

  const visibleCategories =
    filter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === filter);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools, Foundations & Interests."
            description="A clear look at the technologies I work with today and the emerging domains I am actively exploring."
          />

          {/* Interactive filter pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition-all ${
                filter === 'all'
                  ? 'liquid-btn-primary'
                  : 'liquid-btn text-slate-200'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                onClick={() => setFilter(cat.id)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-medium transition-all ${
                  filter === cat.id
                    ? 'liquid-btn-primary'
                    : 'liquid-btn text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => {
            const isWide =
              filter !== 'all' || category.id === 'interests' || category.id === 'frontend';
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ delay: idx * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div className="mb-6 flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400">
                    {category.eyebrow}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {category.label}
                  </h3>
                  <p className="text-sm text-slate-400">{category.description}</p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-3 ${
                    isWide ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
                  }`}
                >
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="liquid-tile group flex items-start gap-3.5 rounded-2xl p-4 hover:-translate-y-0.5"
                    >
                      <span className="liquid-chip flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-cyan-300 transition-transform group-hover:scale-105">
                        <SkillIcon name={item.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-slate-100">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
