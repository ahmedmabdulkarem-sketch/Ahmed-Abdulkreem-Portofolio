import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Grid, Briefcase, Terminal, Moon, Sun, Languages } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

export function Navigation() {
  const { theme, toggleTheme, language, toggleLanguage, t } = useAppContext();
  const [activeSection, setActiveSection] = useState('hero');

  const NAV_ITEMS = [
    { id: 'hero', icon: Home, labelKey: 'nav.home' },
    { id: 'skills', icon: Grid, labelKey: 'nav.skills' },
    { id: 'projects', icon: Briefcase, labelKey: 'nav.projects' },
    { id: 'sandbox', icon: Terminal, labelKey: 'nav.sandbox' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDarkMode = theme === 'dark';

  return (
    <>
      {/* Desktop Sticky Header */}
      <header className="hidden md:flex fixed top-0 left-0 right-0 z-40 h-16 items-center justify-between px-6 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-xl border-b border-zinc-200/50 dark:border-zinc-800/50">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">Ahmed Abdulkareem</span>
        </div>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors cursor-pointer rounded-lg ${
                activeSection === item.id
                  ? 'text-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/50'
              }`}
            >
              {activeSection === item.id && (
                <motion.div
                  layoutId="desktop-nav-active"
                  className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800/50 rounded-lg -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {t(item.labelKey)}
            </button>
          ))}
          
          <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-700 mx-2" />
          
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
            aria-label="Toggle language"
          >
            <Languages className="w-4 h-4" />
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-200/50 dark:border-zinc-800/50 pb-safe">
        <nav className="flex items-center justify-around px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex flex-col items-center justify-center w-16 h-12 relative cursor-pointer ${
                  isActive ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-500 dark:text-zinc-400'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={`w-5 h-5 mb-1 ${isActive ? 'scale-110 transition-transform' : ''}`} />
                <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Actions Floating (Top Right) */}
      <div className="md:hidden fixed top-4 right-4 z-40 flex items-center gap-2">
        <button
          onClick={toggleLanguage}
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-900 dark:text-zinc-100 shadow-sm cursor-pointer"
          aria-label="Toggle language"
        >
          <span className="text-sm font-bold">{language === 'en' ? 'AR' : 'EN'}</span>
        </button>
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-11 h-11 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-900 dark:text-zinc-100 shadow-sm cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </>
  );
}
