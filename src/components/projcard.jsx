import { FiGithub, FiExternalLink, FiLayers } from 'react-icons/fi';

const isValidLink = (url) =>
  Boolean(url && url !== '#' && url !== 'https://github.com' && !url.includes('example.com'));

const ProjectCard = ({ title, category, description, tags, image, github, demo }) => {
  const hasGithub = isValidLink(github);
  const hasDemo = isValidLink(demo);

  return (
    <div className="group rounded-2xl theme-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="relative overflow-hidden aspect-video theme-card-muted border-b border-[var(--theme-border)]">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-sky-500/10 via-transparent to-teal-500/10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md theme-accent-bg border">
                <FiLayers aria-hidden="true" /> {category || 'Web Application'}
              </span>
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
            </div>
            <div>
              <div className="text-xs font-medium theme-subtle mb-1">Architecture &amp; Stack</div>
              <div className="text-sm font-semibold theme-heading truncate">{tags.join(' • ')}</div>
            </div>
          </div>
        )}
        {(hasGithub || hasDemo) && (
          <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            {hasGithub && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/90 text-slate-900 rounded-full hover:bg-sky-500 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                title="View Source Code"
                aria-label={`View source code for ${title}`}
              >
                <FiGithub size={20} />
              </a>
            )}
            {hasDemo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-white/90 text-slate-900 rounded-full hover:bg-sky-500 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                title="Live Demo"
                aria-label={`Open live demo for ${title}`}
              >
                <FiExternalLink size={20} />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold theme-heading mb-2 group-hover:text-sky-500 transition-colors">
          {title}
        </h3>
        <p className="theme-copy text-sm mb-4 flex-grow leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--theme-border)]">
          {tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-sky-900/40"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-3 mt-3 border-t border-[var(--theme-border)] text-xs font-semibold">
          {hasGithub ? (
            <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 theme-accent hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
              <FiGithub size={14} aria-hidden="true" /> Source Code
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 theme-subtle cursor-not-allowed" aria-disabled="true">
              <FiGithub size={14} aria-hidden="true" /> Repo Pending
            </span>
          )}
          {hasDemo ? (
            <a href={demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 theme-accent hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
              <FiExternalLink size={14} aria-hidden="true" /> Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 theme-subtle cursor-not-allowed" aria-disabled="true">
              <FiExternalLink size={14} aria-hidden="true" /> Demo Pending
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
