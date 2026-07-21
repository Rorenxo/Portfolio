import { motion } from 'framer-motion';
import { FiFolder, FiDownload, FiArrowDown } from 'react-icons/fi';
import Button from '../components/button';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden theme-hero">
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-sky-400/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            className="md:col-span-7 text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full theme-accent-bg text-xs font-semibold mb-6 border">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Open to Internship & Remote Opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold theme-heading tracking-tight leading-tight mb-4">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-cyan-600 to-teal-600 dark:from-sky-300 dark:via-cyan-300 dark:to-teal-300">Lorenxo</span>
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold theme-accent mb-6">
              4th Year BS Information Technology Student
            </h2>

            <p className="theme-copy text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto md:mx-0">
              Specializing in <span className="font-semibold theme-heading">Graphic Design</span> while building modern, responsive web systems as an <span className="font-semibold theme-heading">Aspiring Front-End Developer</span>. Ready for IT Operations, Virtual Support, and Visual Media roles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button href="#projects" icon={FiFolder}>
                View Projects
              </Button>
              <Button href="/Lorenzo_Resume.pdf" download="Lorenzo_Resume.pdf" variant="secondary" icon={FiDownload}>
                Download CV
              </Button>
            </div>
          </motion.div>
          <motion.div 
            className="md:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl p-2 bg-gradient-to-tr from-sky-500 via-cyan-500 to-teal-500 shadow-2xl shadow-sky-500/20">
              <div className="w-full h-full theme-card-muted rounded-xl overflow-hidden relative flex items-center justify-center">
                <img
                  src="https://via.placeholder.com/400x400/0f172a/ffffff?text=Lorenzo+Profile"
                  alt="Lorenzo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 text-center">
          <a href="#about" className="inline-flex flex-col items-center text-xs theme-subtle hover:text-sky-500 transition-colors">
            <span>Scroll Down</span>
            <FiArrowDown className="mt-1 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
