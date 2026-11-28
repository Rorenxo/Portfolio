import { FiEye, FiDownload, FiCheckCircle } from 'react-icons/fi';
import Button from '../components/button';

const Resume = () => {
  const resumePath = "/Lingad_John_Lourence_Resume.pdf";

  return (
    <section id="resume" className="py-20 theme-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Professional Resume</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            View or download my CV for full details on my technical background, certifications, and project experience.
          </p>
        </div>

        <div className="max-w-3xl mx-auto rounded-3xl theme-card border px-5 py-6 pt-9 p-4 sm:p-12 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5 pb-8 border-b border-[var(--theme-border)] text-center sm:text-left">
            <div>
              <h3 className="text-2xl font-bold theme-heading">John Lourence T. Lingad</h3>
            </div>
            <div className="flex items-center justify-center gap-2.5 w-auto">
              <Button href={resumePath} variant="outline" icon={FiEye} className="text-xs px-3.5 py-2">
                View Resume
              </Button>
              <Button href={resumePath} download="Lingad_John_Lourence_Resume.pdf" icon={FiDownload} className="text-xs px-3.5 py-2">
                Download CV
              </Button>
            </div>
          </div>

          <div className="pt-8 space-y-6">
            <div>
              <h4 className="text-sm font-bold theme-heading mb-3">Core Value Proposition</h4>
              <p className="text-sm theme-copy leading-relaxed">
                I bridge the gap between clean front-end engineering, visual design, and certified IT infrastructure support. Backed by TESDA CSS NC II and Cisco networking credentials,
                I build responsive web applications and maintain reliable day-to-day technical operations.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-bold theme-heading mb-3">Target Roles & Setup</h4>
                <ul className="space-y-2 text-sm theme-copy">
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500 shrink-0" aria-hidden="true" /> IT Support &amp; Systems Administration</li>
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500 shrink-0" aria-hidden="true" /> Front-End Web Development</li>
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500 shrink-0" aria-hidden="true" /> Graphic Designer</li>
                  <li className="flex items-center gap-2"><FiCheckCircle className="text-sky-500 shrink-0" aria-hidden="true" /> Remote or Olongapo City / SBFZ On-Site</li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold theme-heading mb-3">Technical Stack &amp; Tools</h4>
                <p className="text-sm theme-copy leading-relaxed">
                  React, Vite, Tailwind CSS, HTML/CSS, JavaScript, PHP, Supabase, Adobe Photoshop, Adobe Illustrator, Canva, Figma Microsoft Office.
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
