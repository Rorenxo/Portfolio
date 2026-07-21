import { experiences } from '../data/exp';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Job Experience & Journey</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Practical application across academic leadership, freelance graphic commissions, hands-on IT labs, and self-directed front-end development.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative border-l-2 border-sky-500/30 ml-4 md:ml-32 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Marker */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-sky-600 border-4 border-white dark:border-slate-900 shadow" />

              <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                    <FiCalendar /> {exp.period}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {exp.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{exp.role}</h3>
                <h4 className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-3">{exp.institution}</h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((item, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Opportunity Banner */}
        <div className="mt-16 text-center max-w-2xl mx-auto p-6 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-lg">
          <FiBriefcase className="text-3xl mx-auto mb-2" />
          <h3 className="text-lg font-bold">Currently seeking internship, freelance, and entry-level opportunities.</h3>
          <p className="text-xs text-sky-100 mt-1">Available for  Graphic Design and Virtual Assistance.</p>
        </div>

      </div>
    </section>
  );
};

export default Experience;