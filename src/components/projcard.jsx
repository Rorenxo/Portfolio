import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiLayers } from 'react-icons/fi';

const isValidLink = (url) =>
  Boolean(url && url !== '#' && url !== 'https://github.com' && !url.includes('example.com'));

const ProjectCard = ({
  title,
  category,
  description,
  tags,
  image,
  images,
  github,
  demo,
  horizontal = false,
  reversed = false,
}) => {
  const hasGithub = isValidLink(github);
  const hasDemo = isValidLink(demo);
  const gallery = images && images.length > 0 ? images : image ? [image] : [];
  const hasSlides = gallery.length > 1;
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (!hasSlides) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % gallery.length);
    }, 22000);
    return () => clearInterval(timer);
  }, [hasSlides, gallery.length]);

  const currentImage = gallery[slideIdx % Math.max(gallery.length, 1)] || null;

  const mediaBlock = (
    <div
      className={`relative overflow-hidden aspect-video theme-card-muted ${
        horizontal
          ? 'w-full md:w-[54%] shrink-0 rounded-xl border border-[var(--theme-border)] shadow-lg'
          : 'border-b border-[var(--theme-border)]'
      }`}
    >
      {currentImage ? (
        <>
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImage}
              src={currentImage}
              alt={hasSlides ? `${title} preview ${slideIdx + 1}` : title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </AnimatePresence>
          {hasSlides && (
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-slate-950/60 backdrop-blur-sm">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show ${title} screenshot ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? 'w-4 bg-sky-400' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          )}
        </>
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
      {!horizontal && (hasGithub || hasDemo) && (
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
  );

  if (horizontal) {
    return (
      <div
        className={`group relative rounded-2xl theme-card border p-5 md:p-6 transition-all duration-300 hover:shadow-xl flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
          reversed ? 'md:flex-row-reverse' : ''
        }`}
      >
        {mediaBlock}

        <div className="flex flex-col flex-grow justify-center w-full">
          <h3 className="text-xl lg:text-2xl font-bold theme-heading group-hover:text-sky-500 transition-colors">
            {title}
          </h3>
          {category && (
            <p className="text-xs sm:text-sm font-medium theme-accent mt-0.5 mb-3">
              {category}
            </p>
          )}
          <p className="theme-copy text-sm mb-4 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs font-medium px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-sky-900/40"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {hasDemo ? (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <FiExternalLink size={14} aria-hidden="true" /> Live Demo
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg theme-card-muted border theme-subtle text-xs sm:text-sm font-semibold cursor-not-allowed"
                aria-disabled="true"
              >
                <FiExternalLink size={14} aria-hidden="true" /> Demo Pending
              </span>
            )}

            {hasGithub ? (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                title="View Source Code"
                aria-label={`View source code for ${title}`}
                className="p-2.5 rounded-full theme-card-muted border theme-heading hover:text-sky-500 hover:border-sky-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <FiGithub size={18} aria-hidden="true" />
              </a>
            ) : (
              <span
                title="Repo Pending"
                aria-disabled="true"
                className="p-2.5 rounded-full theme-card-muted border theme-subtle cursor-not-allowed"
              >
                <FiGithub size={18} aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-2xl theme-card border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {mediaBlock}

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
