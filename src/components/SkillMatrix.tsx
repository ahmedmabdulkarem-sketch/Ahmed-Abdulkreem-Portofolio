import { useState } from 'react';
import { getSkills } from '@/data';
import { Badge } from '@/components/ui/Badge';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '@/contexts/AppContext';

export function SkillMatrix() {
  const { language, t } = useAppContext();
  const SKILLS = getSkills(language);
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // When language changes, if the active category is not "All" and not in the new categories list, reset to "All"
  if (activeCategory !== 'All' && !categories.includes(activeCategory)) {
    setActiveCategory('All');
  }

  const filteredSkills = activeCategory === 'All' ? SKILLS : SKILLS.filter((s) => s.category === activeCategory);

  const getBadgeVariant = (level: string) => {
    switch (level) {
      case 'Expert': return 'expert';
      case 'Advanced': return 'advanced';
      case 'Intermediate': return 'intermediate';
      default: return 'outline';
    }
  };

  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4">{t('skills.title')}</h2>
        <p className="text-zinc-600 dark:text-zinc-400">{t('skills.subtitle')}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          onClick={() => setActiveCategory('All')}
          aria-pressed={activeCategory === 'All'} className="skill-filter px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
        >
          {t('skills.all')}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat} className="skill-filter px-4 py-2 rounded-lg text-sm font-medium cursor-pointer"
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <AnimatePresence>
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div className="skill-tile inline-flex items-center gap-2 px-4 py-2 rounded-xl">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{skill.name}</span>
                <Badge variant={getBadgeVariant(skill.level)}>{skill.level}</Badge>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
