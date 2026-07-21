import { motion } from 'framer-motion';

const SkillCard = ({ name, level, IconComponent }) => {
  return (
    <div className="p-4 rounded-xl theme-card border transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {IconComponent && <div className="theme-accent text-xl">{IconComponent}</div>}
          <span className="font-semibold theme-heading">{name}</span>
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded theme-accent-bg border">
          {level}%
        </span>
      </div>
      <div className="w-full theme-card-muted rounded-full h-2 overflow-hidden">
        <motion.div
          className="bg-gradient-to-r from-sky-500 to-blue-600 h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default SkillCard;
