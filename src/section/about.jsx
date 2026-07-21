import { motion } from 'framer-motion';
import { FiAward, FiCode, FiPenTool, FiCheckCircle } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            I bridge the gap between aesthetics and functionality—delivering clean graphic solutions alongside modern web interfaces and practical IT operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-2xl mb-6">
                <FiCode />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Academic Foundation</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                4th-year Bachelor of Science in Information Technology (BSIT) candidate focused on software logic, database structure, and modern web application development.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">BSIT Candidate</span>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-2xl mb-6">
                <FiAward />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">IT & Cisco Credentials</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300 text-sm mb-4">
                <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> TESDA CSS NC II Passer</li>
                <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> Cisco: Intro to Cybersecurity</li>
                <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> Cisco: Intro to Networks</li>
              </ul>
            </div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">Certified Technical Competency</span>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-8 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-2xl mb-6">
                <FiPenTool />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Graphic Design Specialties</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                Crafting logos, custom medals, trophy badges, infographics, and marketing assets utilizing Adobe Photoshop, Illustrator, and Canva.
              </p>
            </div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">Photoshop • Illustrator • Canva</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;