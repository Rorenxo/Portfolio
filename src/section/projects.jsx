import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/projcard';
import LightboxModal from '../components/lightboxmodal';
import { webProjects, graphicDesignProjects } from '../data/proj';
import { FiMaximize2, FiLayers, FiRefreshCw } from 'react-icons/fi';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedImage, setSelectedImage] = useState(null);
  const [stackedIndex, setStackedIndex] = useState(0);

  const tabButtonClass = (tabKey) =>
    `px-5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
      activeTab === tabKey
        ? 'bg-sky-600 text-white shadow'
        : 'theme-copy hover:text-sky-600 dark:hover:text-sky-400'
    }`;

  const handleStackedCycle = (e, item) => {
    e.stopPropagation();
    setStackedIndex((prev) => (prev + 1) % item.images.length);
  };

  return (
    <section id="projects" className="py-16 sm:py-20 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold theme-heading mb-3">Featured Projects</h2>
          <div className="w-12 h-1 bg-sky-600 mx-auto rounded-full mb-4" />
          <p className="theme-copy text-xs sm:text-sm md:text-base leading-relaxed">
            Explore web application builds and verified graphic design deliverables.
          </p>
        </div>
        <div className="flex justify-center mb-8 sm:mb-10">
          <div role="tablist" aria-label="Project categories" className="inline-flex p-1 rounded-xl theme-card-muted border gap-1">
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl mx-auto"
          >
            {webProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}
        {activeTab === 'design' && (
          <div
            id="projects-panel-design"
            role="tabpanel"
            aria-labelledby="projects-tab-design"
            className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5 md:gap-6 max-w-5xl mx-auto"
          >
            {graphicDesignProjects.map((item) => {
              if (item.isStacked) {
                const total = item.images.length;
                const frontImg = item.images[stackedIndex];
                const backImg = item.images[(stackedIndex + 1) % total];

                return (
                  <div
                    key={item.id}
                    className="rounded-xl sm:rounded-2xl overflow-hidden theme-card border shadow-sm sm:shadow-md flex flex-col transition-all duration-300 hover:shadow-lg"
                  >
                    <div
                      className="relative aspect-square w-full overflow-hidden bg-slate-900 cursor-pointer select-none group"
                      onClick={(e) => handleStackedCycle(e, item)}
                      title="Tap to flip and reveal the other artboard"
                    >

                      <img
                        src={backImg}
                        alt="Back layer preview"
                        className="absolute inset-0 w-full h-full object-cover opacity-30 scale-95 transition-all duration-500"
                      />
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={stackedIndex}
                          src={frontImg}
                          alt={`${item.title} - View ${stackedIndex + 1}`}
                          initial={{ y: 0, opacity: 0.8, scale: 0.97 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          exit={{ y: -40, opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      </AnimatePresence>
                      <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-2.5 sm:py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold shadow border border-white/20">
                        <FiRefreshCw size={11} className="text-sky-400" />
                        <span>Flip ({stackedIndex + 1}/{total})</span>
                      </div>

                      <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 z-10">
                        <span className="inline-flex items-center gap-1 text-[9px] sm:text-[11px] px-2 py-0.5 rounded bg-black/70 text-white backdrop-blur-sm">
                          <FiLayers size={10} className="text-sky-400" /> 2 Views
                        </span>
                      </div>
                    </div>
                    <div className="p-2.5 sm:p-4 w-full theme-card-muted border-t border-[var(--theme-border)] flex flex-col justify-between flex-grow gap-1.5 sm:gap-2">
                      <div>
                        <span className="text-[10px] sm:text-xs font-semibold theme-accent block truncate">{item.category}</span>
                        <h3 className="text-xs sm:text-sm md:text-base font-bold theme-heading leading-tight truncate">{item.title}</h3>
                      </div>
                      <div className="flex items-center justify-between gap-1 pt-1 border-t border-[var(--theme-border)]/50">
                        <span className="text-[10px] theme-subtle hidden sm:inline">Photoshop</span>
                        <button
                          type="button"
                          onClick={() => setSelectedImage(item)}
                          className="ml-auto inline-flex items-center gap-1 text-[10px] sm:text-xs px-2 py-1 rounded-md theme-card border theme-heading hover:bg-sky-500 hover:text-white transition-colors"
                          aria-label={`Open full view for ${item.title}`}
                        >
                          <FiMaximize2 size={11} /> Inspect
                        </button>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  aria-label={`Inspect ${item.title} (${item.category})`}
                  className="group rounded-xl sm:rounded-2xl overflow-hidden theme-card border shadow-sm sm:shadow-md text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-2.5 sm:p-4 w-full theme-card-muted border-t border-[var(--theme-border)] flex flex-col justify-between flex-grow gap-1.5 sm:gap-2">
                    <div>
                      <span className="text-[10px] sm:text-xs font-semibold theme-accent block truncate">{item.category}</span>
                      <h3 className="text-xs sm:text-sm md:text-base font-bold theme-heading leading-tight truncate">{item.title}</h3>
                    </div>
                    <div className="flex items-center justify-between gap-1 pt-1 border-t border-[var(--theme-border)]/50">
                      <span className="text-[10px] theme-subtle hidden sm:inline">Photoshop</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-[10px] sm:text-xs theme-subtle group-hover:text-sky-500">
                        <FiMaximize2 size={11} aria-hidden="true" /> View
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

      </div>

      <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  );
};

export default Projects;
