import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/projcard';
import LightboxModal from '../components/lightboxmodal';
import { webProjects, pubmatDesigns, jerseyDesigns } from '../data/proj';
import { FiMaximize2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

function MobileHorizontalSlider({ items, renderItem, labelPrefix = 'Slide' }) {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIdx(Math.max(0, Math.min(items.length - 1, nextIdx)));
  }, [items.length]);

  const scrollTo = useCallback((idx) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' });
  }, []);

  const prev = () => scrollTo((activeIdx - 1 + items.length) % items.length);
  const next = () => scrollTo((activeIdx + 1) % items.length);

  return (
    <div className="sm:hidden">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item, i) => {
          const isActive = i === activeIdx;
          return (
            <motion.div
              key={item.id}
              className="w-full shrink-0 snap-center px-0.5"
              animate={{
                opacity: isActive ? 1 : 0.25,
                scale: isActive ? 1 : 0.96,
              }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {renderItem(item)}
            </motion.div>
          );
        })}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-between mt-3 px-1">
          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`${labelPrefix} ${i + 1}`}
                onClick={() => scrollTo(i)}
                className="rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                style={{
                  width: i === activeIdx ? '20px' : '7px',
                  height: '7px',
                  background: i === activeIdx ? 'var(--theme-accent)' : 'var(--theme-border)',
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${labelPrefix.toLowerCase()}`}
              className="p-1.5 rounded-lg theme-card border theme-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FiChevronLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${labelPrefix.toLowerCase()}`}
              className="p-1.5 rounded-lg theme-card border theme-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FiChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DesignCard({ item, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Inspect ${item.title} (${item.category})`}
      className="group w-full rounded-2xl overflow-hidden theme-card border shadow-sm sm:shadow-md text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-3.5 sm:p-4 w-full theme-card-muted border-t border-[var(--theme-border)] flex flex-col justify-between flex-grow gap-2">
        <div>
          <span className="text-[11px] sm:text-xs font-semibold theme-accent block truncate">
            {item.category}
          </span>
          <h3 className="text-sm sm:text-base font-bold theme-heading leading-tight truncate mt-0.5">
            {item.title}
          </h3>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--theme-border)]/50">
          <span className="text-[11px] theme-subtle">{item.tools?.[0] || 'Adobe Photoshop'}</span>
          <span className="inline-flex items-center gap-1 text-xs theme-subtle group-hover:text-sky-500 transition-colors">
            <FiMaximize2 size={12} aria-hidden="true" /> View
          </span>
        </div>
      </div>
    </button>
  );
}

const Projects = () => {
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedImage, setSelectedImage] = useState(null);

  const tabButtonClass = (tabKey) =>
    `px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${activeTab === tabKey
      ? 'bg-sky-600 text-white shadow'
      : 'theme-copy hover:text-sky-600 dark:hover:text-sky-400'
    }`;

  return (
    <section id="projects" className="py-16 sm:py-20 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold theme-heading mb-3">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-sky-600 mx-auto rounded-full mb-4" />
          <p className="theme-copy text-xs sm:text-sm md:text-base leading-relaxed">
            Explore web application builds and verified graphic design deliverables.
          </p>
        </div>

        <div className="flex justify-center mb-8 sm:mb-10">
          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex p-1 rounded-xl theme-card-muted border gap-1"
          >
            <button
              id="projects-tab-applications"
              type="button"
              role="tab"
              aria-selected={activeTab === 'applications'}
              aria-controls="projects-panel-applications"
              onClick={() => setActiveTab('applications')}
              className={tabButtonClass('applications')}
            >
              Applications
            </button>
            <button
              id="projects-tab-design"
              type="button"
              role="tab"
              aria-selected={activeTab === 'design'}
              aria-controls="projects-panel-design"
              onClick={() => setActiveTab('design')}
              className={tabButtonClass('design')}
            >
              Graphic Design
            </button>
          </div>
        </div>

        {activeTab === 'applications' && (
          <div
            id="projects-panel-applications"
            role="tabpanel"
            aria-labelledby="projects-tab-applications"
            className="max-w-6xl mx-auto"
          >
            <MobileHorizontalSlider
              items={webProjects}
              labelPrefix="Application"
              renderItem={(project) => <ProjectCard {...project} />}
            />

            <div className="hidden sm:flex sm:flex-col gap-8 max-w-5xl mx-auto">
              {webProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  {...project}
                  horizontal
                  reversed={idx % 2 === 1}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'design' && (
          <div
            id="projects-panel-design"
            role="tabpanel"
            aria-labelledby="projects-tab-design"
            className="max-w-6xl mx-auto space-y-10 sm:space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider theme-accent whitespace-nowrap">
                  Pubmat Designs
                </h3>
                <div className="flex-1 h-px bg-[var(--theme-border)]" />
                <span className="text-xs theme-subtle sm:hidden">Swipe to browse</span>
              </div>

              <MobileHorizontalSlider
                items={pubmatDesigns}
                labelPrefix="Pubmat"
                renderItem={(item) => (
                  <DesignCard item={item} onSelect={setSelectedImage} />
                )}
              />

              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {pubmatDesigns.map((item) => (
                  <DesignCard key={item.id} item={item} onSelect={setSelectedImage} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider theme-accent whitespace-nowrap">
                  Jersey Designs
                </h3>
                <div className="flex-1 h-px bg-[var(--theme-border)]" />
                <span className="text-xs theme-subtle sm:hidden">Swipe to browse</span>
              </div>

              <MobileHorizontalSlider
                items={jerseyDesigns}
                labelPrefix="Jersey"
                renderItem={(item) => (
                  <DesignCard item={item} onSelect={setSelectedImage} />
                )}
              />

              <div className="hidden sm:grid sm:grid-cols-2 gap-6">
                {jerseyDesigns.map((item) => (
                  <DesignCard key={item.id} item={item} onSelect={setSelectedImage} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  );
};

export default Projects;
