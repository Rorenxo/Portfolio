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
    <section id="skills" className="py-20 theme-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-heading mb-4">Skills &amp; Tools</h2>
          <div className="w-16 h-1 bg-sky-600 mx-auto rounded-full mb-6" />
          <p className="theme-copy leading-relaxed">
            Core front-end technologies, IT &amp; networking fundamentals, and graphic design tools used across my projects.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          {skillItems.map((skill) => (
            <div key={skill.name} className="relative group flex flex-col items-center justify-center p-3 rounded-xl theme-card border">
              <motion.img
                src={skill.asset}
                alt={skill.name}
                whileHover={{ scale: 1.12 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="h-16 w-24 object-contain"
              />
              <span className="mt-2 text-xs font-medium theme-copy">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
