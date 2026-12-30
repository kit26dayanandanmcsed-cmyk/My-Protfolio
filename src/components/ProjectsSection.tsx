import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

function TiltCard({
  project,
  featured,
  onSelect,
}: {
  project: ProjectItem;
  featured: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 5,
      rotateY: (px - 0.5) * 5,
    });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  const accentBorder =
    project.accent === 'violet'
      ? 'hover:border-violet-400/35'
      : project.accent === 'blue'
        ? 'hover:border-blue-400/35'
        : 'hover:border-cyan-400/35';

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.2s ease-out, border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`glass-panel glass-panel-hover group relative flex h-full flex-col overflow-hidden rounded-[28px] ${accentBorder} ${
        featured ? 'md:col-span-2 lg:flex-row' : ''
      }`}
    >
      {/* Thumbnail */}
      <div
        onClick={() => onSelect(project)}
        className={`relative cursor-pointer overflow-hidden bg-[#060910] ${
          featured ? 'aspect-[16/10] lg:aspect-auto lg:w-[54%]' : 'aspect-[16/10]'
        }`}
      >
        <img
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/90 via-transparent to-black/20" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="liquid-chip rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-white">
            {project.index}
          </span>
          <span
            className={`liquid-chip rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
              project.status === 'Live Web App'
                ? 'border-emerald-300/45 bg-emerald-500/20 text-emerald-200'
                : 'text-slate-100'
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:p-9' : ''
        }`}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400">
            {project.subtitle}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          {project.tagline && (
            <p className="mt-2 font-mono text-xs text-violet-300/90">
              &ldquo;{project.tagline}&rdquo;
            </p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="liquid-chip rounded-full px-3 py-1 font-mono text-[11px] text-slate-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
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
              className="liquid-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
            >
              <Github className="h-3.5 w-3.5" />
              View Source Code
            </a>
          ) : project.liveUrl ? (
            <span
              title="Dedicated repository URL is not linked yet"
              className="liquid-chip inline-flex cursor-not-allowed items-center gap-1.5 rounded-full px-3.5 py-2.5 font-mono text-[11px] text-slate-400"
            >
              <Github className="h-3.5 w-3.5" />
              Source Pending
            </span>
          ) : null}

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="liquid-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm"
          >
            <Eye className="h-3.5 w-3.5" />
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected Builds & Concepts."
            description="Practical web builds alongside hackathon and innovation concepts focused on security, digital identity, smart mobility, and everyday utility."
          />
          <p className="font-mono text-xs text-slate-500">
            {String(PROJECTS.length).padStart(2, '0')} showcased entries
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <TiltCard
              key={project.id}
              project={project}
              featured={idx === 0}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
