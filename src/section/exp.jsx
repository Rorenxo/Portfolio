import { experiences } from '../data/exp';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 theme-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Experience &amp; Journey</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            Hands-on experience in IT support, administrative operations, &amp; customer service, complemented by practical skills developed through academic and professional work. </p>
        </div>

        <div className="max-w-3xl mx-auto relative border-l-2 border-sky-500/30 pl-6 sm:pl-8 space-y-10">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">

              {/* Timeline */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-sky-600 border-4 border-[var(--theme-bg)] shadow" />

              <div className="p-6 rounded-2xl theme-card border shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full theme-accent-bg border">
                    <FiCalendar aria-hidden="true" /> {exp.period}
                  </span>
                  <span className="text-xs font-medium theme-subtle">
                    {exp.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold theme-heading mb-1">{exp.role}</h3>
                <h4 className="text-sm font-medium theme-accent mb-3">{exp.institution}</h4>
                <p className="theme-copy text-sm leading-relaxed mb-4">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((item, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded theme-card-muted border theme-copy font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-lg">
          <FiBriefcase className="text-3xl mx-auto mb-2" aria-hidden="true" />
          <h3 className="text-lg font-bold">Open to IT, Front-End Developer Internships, and Entry-Level Roles.</h3>
          <p className="text-xs text-sky-100 mt-1">Also available for Graphic Design and Remote Virtual Support.</p>
        </div>

      </div>
    </section>
  );
};

export default Experience;
