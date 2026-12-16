import { useEffect, useState } from 'react';
import { Briefcase, Grid2X2, Home, Languages, Moon, Sun, Terminal } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const destinations = [
  { id: 'hero', icon: Home, label: 'nav.home' },
  { id: 'projects', icon: Briefcase, label: 'nav.projects' },
  { id: 'skills', icon: Grid2X2, label: 'nav.skills' },
  { id: 'sandbox', icon: Terminal, label: 'nav.sandbox' },
];

export function Navigation() {
  const { theme, toggleTheme, language, toggleLanguage, t } = useAppContext();
  const [activeSection, setActiveSection] = useState('hero');
  const ar = language === 'ar';

  useEffect(() => {
    const sections = destinations.map(({ id }) => document.getElementById(id));
    const update = () => {
      const active = [...sections].reverse().find(section => section && section.getBoundingClientRect().top <= window.innerHeight / 3);
      setActiveSection(active?.id ?? 'hero');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <header className="portfolio-header">
      <div className="header-inner">
        <a className="portfolio-brand" href="#hero">
          <span aria-hidden="true">{ar ? 'أع' : 'AA'}</span>
          <b>{ar ? 'أحمد عبد الكريم' : 'Ahmed Abdulkareem'}</b>
        </a>
        <nav className="portfolio-nav" aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}>
          {destinations.map(({ id, icon: Icon, label }) => (
            <a key={id} href={'#' + id} aria-current={activeSection === id ? 'location' : undefined}>
              <span className="nav-icon"><Icon size={20} aria-hidden="true" /></span>
              <span>{t(label)}</span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" onClick={toggleLanguage} aria-label={ar ? 'Switch to English' : 'التبديل إلى العربية'}><Languages size={17} aria-hidden="true" /><span lang={ar ? 'en' : 'ar'}>{ar ? 'EN' : 'ع'}</span></button>
          <button type="button" onClick={toggleTheme} aria-label={ar ? 'تبديل المظهر الداكن' : 'Toggle dark mode'} aria-pressed={theme === 'dark'}>
            {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
