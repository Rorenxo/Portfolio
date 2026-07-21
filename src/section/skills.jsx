import { motion } from 'framer-motion';

// Use SVGs from the public folder (served from root).
const skillItems = [
  { name: 'HTML', asset: '/html-5.svg' },
  { name: 'CSS', asset: '/css-3.svg' },
  { name: 'JavaScript', asset: '/javascript.svg' },
  { name: 'React', asset: '/react.svg' },
  { name: 'Tailwind CSS', asset: '/ng-tailwind.svg' },
  { name: 'MySQL', asset: '/mysql.svg' },
  { name: 'Photoshop', asset: '/photoshop.svg' },
  { name: 'Illustrator', asset: '/illustrator.svg' },
  { name: 'Canva', asset: '/canva.svg' },
  { name: 'Networking', asset: '/networking.svg' },
  { name: 'Microsoft Office', asset: '/microsoft-office.svg' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Skills & Tools</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            A blend of technical skills, creative tools, and support capabilities that I continue to strengthen every day.
          </p>
        </div>

        {/* Use flex-wrap and center so incomplete final rows are centered */}
        <div className="flex flex-wrap justify-center gap-6">
          {skillItems.map((skill) => (
            <div key={skill.name} className="relative group flex items-center justify-center">
              <motion.img
                src={skill.asset}
                alt={skill.name}
                whileHover={{ scale: 1.2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="h-18 w-28 object-contain cursor-pointer"
              />

              {/* name overlay shown on hover */}
              <div className="absolute inset-0 flex items-end justify-center pb-2 pointer-events-none">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/70 text-white text-sm rounded px-2 py-1">
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
