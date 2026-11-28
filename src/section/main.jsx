import { motion } from 'framer-motion';
import { FiFolder, FiDownload } from 'react-icons/fi';
import Button from '../components/button';
import profileImg from '../assets/fafa.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-24 sm:pt-28 pb-16 flex items-center justify-center overflow-hidden theme-hero">
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-sky-400/10 dark:bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">

          <motion.div
            className="order-1 md:order-2 md:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src={profileImg}
              alt="John Lourence T. Lingad"
              className="w-56 sm:w-72 md:w-full max-w-sm h-auto object-contain border-0 drop-shadow-xl"
            />
          </motion.div>

          <motion.div
            className="order-2 md:order-1 md:col-span-7 text-center md:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <h1 className="text-[clamp(1.3rem,5.2vw,2.75rem)] md:text-[clamp(1.95rem,3.05vw,3.05rem)] font-extrabold theme-heading tracking-tight leading-[1.12] mb-4 whitespace-nowrap">
              John Lourence T. Lingad
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold theme-accent mb-6">
              BS Information Technology Student | Web Developer
            </h2>

            <p className="theme-copy text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto md:mx-0">
              Passionate about <span className="font-semibold theme-heading">Web Development, UI/UX Design, and Graphic Design, </span> with practical experience in  <span className="font-semibold theme-heading">IT Support & Operations.</span> <span className="font-semibold theme-heading"> </span> experience.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:gap-4 justify-center md:justify-start w-full sm:w-auto">
              <Button href="#projects" icon={FiFolder} className="w-full sm:w-auto justify-center text-xs sm:text-sm">
                View Projects
              </Button>
              <Button href="/Lingad_John_Lourence_Resume.pdf" download="Lingad_John_Lourence_Resume.pdf" variant="secondary" icon={FiDownload} className="w-full sm:w-auto justify-center text-xs sm:text-sm">
                Download CV
              </Button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
