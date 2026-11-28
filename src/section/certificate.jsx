import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import CertificateCard from '../components/cert';
import { certificates } from '../data/certificate';

function MobileCertificatesSlider({ items }) {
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
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((cert, i) => {
          const isActive = i === activeIdx;
          return (
            <motion.div
              key={cert.id}
              className="w-full shrink-0 snap-center px-1"
              animate={{
                opacity: isActive ? 1 : 0.35,
                scale: isActive ? 1 : 0.96,
              }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <CertificateCard {...cert} />
            </motion.div>
          );
        })}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-between mt-4 px-2">
          <div className="flex items-center gap-1.5">
            {items.map((cert, i) => (
              <button
                key={cert.id}
                type="button"
                aria-label={`Certificate ${i + 1}`}
                onClick={() => scrollTo(i)}
                className="rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                style={{
                  width: i === activeIdx ? '22px' : '7px',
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
              aria-label="Previous certificate"
              className="p-2 rounded-lg theme-card border theme-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FiChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next certificate"
              className="p-2 rounded-lg theme-card border theme-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <FiChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const Certificates = () => {
  return (
    <section id="certificates" className="py-20 theme-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Certificates &amp; Credentials</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            Verified certifications validating technical expertise in Computer Systems Servicing, Cybersecurity fundamentals, and Cisco Network Infrastructure.
          </p>
        </div>

        {/* Mobile: 1 card swipeable slider like Projects section */}
        <MobileCertificatesSlider items={certificates} />

        {/* Desktop / Tablet: multi-column grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} {...cert} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;
