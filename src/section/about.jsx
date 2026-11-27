import { motion } from 'framer-motion';
import { FiServer, FiCode, FiPenTool } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="py-20 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">About Me</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            I bridge modern front-end development, practical IT operations, and clean visual design—delivering responsive web interfaces backed by hands-on technical experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-2xl theme-card border shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-2xl mb-6">
                <FiCode aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold theme-heading mb-3">Front-End &amp; BSIT Foundation</h3>
              <p className="theme-copy text-sm leading-relaxed mb-4">
                4th-year Bachelor of Science in Information Technology (BSIT) candidate focused on React interfaces, component architecture, and database-backed web applications.
              </p>
            </div>
            <span className="text-xs font-semibold theme-accent">BSIT Candidate</span>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-2xl theme-card border shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-2xl mb-6">
                <FiServer aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold theme-heading mb-3">IT Operations &amp; Support</h3>
              <p className="theme-copy text-sm leading-relaxed mb-4">
                Completed 240 hours of municipal IT &amp; administrative OJT—troubleshooting hardware, printers, and office networks while maintaining digital documentation.
              </p>
            </div>
            <a href="#certificates" className="text-xs font-semibold theme-accent hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">
              View IT &amp; Cisco Credentials →
            </a>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-2xl theme-card border shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl theme-accent-bg border flex items-center justify-center text-2xl mb-6">
                <FiPenTool aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold theme-heading mb-3">Graphic Design Craft</h3>
              <p className="theme-copy text-sm leading-relaxed mb-4">
                Crafting UI assets, brand visuals, custom medals, infographics, and print materials using Adobe Photoshop, Illustrator, and Canva.
              </p>
            </div>
            <span className="text-xs font-semibold theme-accent">Photoshop • Illustrator • Canva</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
