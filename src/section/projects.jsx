import { useState } from 'react';
import ProjectCard from '../components/projcard';
import LightboxModal from '../components/lightboxmodal';
import { webProjects, graphicDesignProjects } from '../data/proj';
import { FiVideo, FiMaximize2 } from 'react-icons/fi';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('applications');
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore web applications, graphic design portfolios, and visual communications.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'applications'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              Applications
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'design'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              Graphic Design
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'video'
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400'
              }`}
            >
              Video Editing
            </button>
          </div>
        </div>

        {/* Tab 1: Web Applications */}
        {activeTab === 'applications' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}

        {/* Tab 2: Graphic Design Lightbox Gallery */}
        {activeTab === 'design' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {graphicDesignProjects.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 aspect-square cursor-pointer border border-slate-200 dark:border-slate-800 shadow-md"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-sky-400">{item.category}</span>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <div className="flex items-center gap-1 text-xs text-slate-300">
                    <FiMaximize2 /> Click to enlarge
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Video Editing Coming Soon Section */}
        {activeTab === 'video' && (
          <div className="p-12 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-center max-w-2xl mx-auto shadow-lg">
            <div className="w-20 h-20 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-4xl mx-auto mb-6">
              <FiVideo />
            </div>
            
            <div className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 text-xs font-bold mb-4 animate-pulse">
              COMING SOON
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">
              Video Editing & Motion Graphics Portfolio
            </h3>
            
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
              This section will showcase my upcoming video editing projects, motion graphics, promotional videos, reels, and creative edits.
            </p>

            <span className="text-xs text-slate-400">Currently in rendering & production phase.</span>
          </div>
        )}

      </div>

      <LightboxModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  );
};

export default Projects;