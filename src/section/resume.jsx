import { FiEye, FiDownload, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/button';

const Resume = () => {
  const resumePath = "/Lingad_John_Lourence_Resume.pdf";

  return (
    <section id="resume" className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Professional Resume</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Review my complete qualification summary, technical competencies, and academic background.
          </p>
        </div>

        <div className="max-w-3xl mx-auto rounded-3xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-8 sm:p-12 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-8 border-b border-slate-200 dark:border-slate-700">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">John Lourence Lingad</h3>
              <p className="text-sm text-sky-600 dark:text-sky-400 font-medium mt-1">
                4th-Year BSIT Student • Graphic Designer • IT Support Aspirant
              </p>
            </div>
            <div className="flex gap-3">
              <Button href={resumePath} variant="outline" icon={FiEye} className="text-xs py-2.5">
                View Resume
              </Button>
              <Button href={resumePath} download="Lorenzo_Resume.pdf" icon={FiDownload} className="text-xs py-2.5">
                Download CV
              </Button>
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Why Employers Take Notice</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                I bring a strong mix of technical capability, creative problem-solving, and real-world experience. From IT support and administrative tasks to visual design and web development, I am eager to contribute value in environments that need adaptability, initiative, and a polished professional approach.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Core Strengths</h4>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> BSIT Student with hands-on experience</li>
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> TESDA CSS NC II certified</li>
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500" /> Cisco-certified in Cybersecurity and Networking</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Tools & Skills</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  React, Tailwind CSS, HTML/CSS, JavaScript, PHP, MySQL, Adobe Photoshop, Adobe Illustrator, Canva, Microsoft Office.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Resume;