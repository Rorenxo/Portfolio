import { FiGithub, FiExternalLink } from 'react-icons/fi';

const ProjectCard = ({ title, description, tags, image, github, demo }) => {
  return (
    <div className="group rounded-2xl theme-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white/90 text-slate-900 rounded-full hover:bg-sky-500 hover:text-white transition-colors"
              title="View Source Code"
            >
              <FiGithub size={20} />
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-white/90 text-slate-900 rounded-full hover:bg-sky-500 hover:text-white transition-colors"
              title="Live Demo"
            >
              <FiExternalLink size={20} />
            </a>
          )}
        </div>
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
      </div>
    </div>
  );
};

export default ProjectCard;
