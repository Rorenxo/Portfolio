import { useState, useEffect } from 'react';
import { FiX, FiLayers } from 'react-icons/fi';

const LightboxModal = ({ image, onClose }) => {
  const isMulti = Boolean(image?.images && image.images.length > 1);
  const [activeSubIndex, setActiveSubIndex] = useState(0);

  const prevImageRef = useState(image)[0];
  if (prevImageRef !== image && activeSubIndex !== 0) {
    setActiveSubIndex(0);
  }

  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  const currentDisplayImage = isMulti ? image.images[activeSubIndex] : image.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div
        className="relative max-w-4xl w-full theme-card rounded-2xl overflow-hidden border"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
        >
          <FiX size={24} />
        </button>

        <div className="p-2 relative flex flex-col items-center">
          <img
            src={currentDisplayImage}
            alt={image.title}
            className="max-h-[70vh] w-full object-contain mx-auto rounded-lg transition-all duration-300"
          />

          {isMulti && (
            <div className="mt-3 flex items-center gap-2">
              {image.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSubIndex(idx)}
                  className={`px-3 py-1 text-xs rounded-full font-medium transition-all ${
                    activeSubIndex === idx
                      ? 'bg-sky-600 text-white shadow'
                      : 'theme-card-muted border theme-copy hover:text-sky-500'
                  }`}
                >
                  Layer {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 theme-card-muted flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 id="lightbox-title" className="text-xl font-bold theme-heading">{image.title}</h3>
              {isMulti && (
                <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-sky-500/10 text-sky-600 dark:text-sky-400 font-medium">
                  <FiLayers size={12} /> {image.images.length} views
                </span>
              )}
            </div>
            <p className="text-sm theme-accent font-medium">{image.category}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {image.tools.map((tool, idx) => (
              <span key={idx} className="text-xs px-2.5 py-1 rounded theme-card-muted border theme-copy font-medium">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LightboxModal;
