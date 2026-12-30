import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="liquid-btn absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Preview image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070c]">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14] via-[#0a0d14]/20 to-transparent" />
              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md">
                  PROJECT {project.index}
                </span>
                <span
                  className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
                    project.status === 'Live Web App'
                      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                      : 'border-violet-400/35 bg-violet-500/15 text-violet-200'
                  }`}
                >
                  {project.status}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-400">{project.subtitle}</p>
              {project.tagline && (
                <p className="mt-2 font-mono text-xs text-slate-400">
                  &ldquo;{project.tagline}&rdquo;
                </p>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.longDescription}
              </p>

              {/* Concept notice */}
              {project.conceptNote && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-3.5 text-xs leading-relaxed text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{project.conceptNote}</span>
                </div>
              )}

              {/* Highlights */}
              <div className="mt-6">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  Key Focus Areas
                </p>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    Live Demo
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    <Github className="h-4 w-4" />
                    View Source Code
                  </a>
                ) : (
                  <span className="liquid-chip inline-flex cursor-not-allowed items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs text-slate-400">
                    <Github className="h-3.5 w-3.5" />
                    Repo not linked yet
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
