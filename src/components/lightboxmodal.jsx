import { FiX } from 'react-icons/fi';

const LightboxModal = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="relative max-w-4xl w-full theme-card rounded-2xl overflow-hidden border">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
        >
          <FiX size={24} />
        </button>
        <div className="p-2">
          <img src={image.image} alt={image.title} className="max-h-[75vh] w-full object-contain mx-auto rounded-lg" />
        </div>
        <div className="p-6 theme-card-muted flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h3 className="text-xl font-bold theme-heading">{image.title}</h3>
            <p className="text-sm theme-accent font-medium">{image.category}</p>
          </div>
          <div className="flex gap-2">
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
