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

      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveCategory('All')}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
            activeCategory === 'All'
              ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900'
              : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:hover:bg-zinc-800'
          }`}
        >
          {t('skills.all')}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:hover:bg-zinc-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="flex flex-wrap justify-center gap-3">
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/50 dark:bg-zinc-900/50 shadow-sm">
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
