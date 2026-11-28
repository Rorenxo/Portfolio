import { useState, useCallback } from 'react';
import pixelImg from '../assets/pixel.jpg';
import me1Img from '../assets/me1.jpg';
import meImg from '../assets/me.jpg';

const IMAGES = [
  { src: pixelImg, alt: 'Pixel art portrait of Lorenzo', rotate: 0 },
  { src: me1Img, alt: 'Casual photo of Lorenzo', rotate: -14 },
  { src: meImg, alt: 'Lorenzo coding at desk', rotate: 10 },
];

const STATS = [
  { value: '200', label: 'OJT Hours' },
  { value: '5+', label: 'Projects Built' },
  { value: '3', label: 'Certifications' },
];

function getCardStyle(stackPos, isFlying, baseRotate, total) {
  const baseX = stackPos * 9;
  const baseY = stackPos * 9;
  const scale = isFlying ? 0.84 : 1 - stackPos * 0.045;
  const rotate = isFlying ? baseRotate - 12 : baseRotate;
  const translateX = isFlying ? baseX + 30 : baseX;
  const translateY = isFlying ? -240 : baseY;

  return {
    position: 'absolute',
    inset: 0,
    borderRadius: '1rem',
    overflow: 'hidden',
    zIndex: isFlying ? total + 10 : total - stackPos,
    opacity: isFlying ? 0 : 1,
    transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
    willChange: 'transform, opacity',
    transition: isFlying
      ? 'transform 360ms cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 300ms ease-out'
      : 'transform 400ms cubic-bezier(0.34, 1.4, 0.64, 1), opacity 250ms ease',
    boxShadow: stackPos === 0 && !isFlying
      ? '0 20px 50px rgba(0, 0, 0, 0.18), 0 4px 16px rgba(0, 0, 0, 0.10)'
      : '0 4px 16px rgba(0, 0, 0, 0.07)',
  };
}

const StackedCards = () => {
  const [topIdx, setTopIdx] = useState(0);
  const [flyingIdx, setFlyingIdx] = useState(null);

  const handleTap = useCallback(() => {
    if (flyingIdx !== null) return;
    setFlyingIdx(topIdx);
    setTopIdx((prev) => (prev + 1) % IMAGES.length);
    setTimeout(() => setFlyingIdx(null), 360);
  }, [flyingIdx, topIdx]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Tap to cycle photos"
      onClick={handleTap}
      onKeyDown={(e) => e.key === 'Enter' && handleTap()}
      className="relative w-64 h-80 sm:w-72 sm:h-96 mx-auto cursor-pointer select-none"
    >
      {IMAGES.map((img, idx) => {
        const stackPos = (topIdx - idx + IMAGES.length) % IMAGES.length;
        const isFlying = idx === flyingIdx;

        return (
          <div
            key={img.src}
            style={getCardStyle(stackPos, isFlying, img.rotate, IMAGES.length)}
          >
            <img
              src={img.src}
              alt={img.alt}
              draggable={false}
              className="w-full h-full object-cover block rounded-2xl"
            />
          </div>
        );
      })}
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold theme-heading tracking-tight leading-tight mb-8 text-center lg:text-left">
              A little bit about{' '}
              <span className="text-sky-600 dark:text-sky-400">me</span>
            </h2>

            <div className="space-y-5 theme-copy text-sm sm:text-base leading-relaxed text-left">
              <p>
                I'm a <span className="font-semibold theme-heading">4th-year BSIT student</span> interested in front-end development, UI/UX design, and IT support. I enjoy building responsive web applications and creating user-friendly digital experiences.
              </p>

              <p>
                I also have a passion for graphic design, creating visual materials and layouts using{' '}
                <span className="font-semibold theme-heading">Adobe Photoshop, Illustrator, and Canva.</span>
              </p>

              <p>
                Beyond development and design, I completed <span className="font-semibold theme-heading">200 hours of municipal IT &amp; administrative OJT</span>, gaining hands-on experience in computer troubleshooting, hardware maintenance, networking, and office documentation. I also hold
                <span className="font-semibold theme-heading"> TESDA CSS NC II and Cisco credentials.</span>
              </p>

              <div className="pt-1">
                <a
                  href="#certificates"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline group"
                >
                  <span>View Tesda &amp; Cisco Credentials</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-6">
              {STATS.map(({ value, label }) => (
                <div key={label} className="text-center lg:text-left">
                  <p className="text-2xl font-extrabold theme-heading">{value}</p>
                  <p className="text-xs theme-subtle font-medium mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <StackedCards />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
