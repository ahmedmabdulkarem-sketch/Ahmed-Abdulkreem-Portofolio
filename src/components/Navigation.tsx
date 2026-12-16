import { useEffect, useState } from 'react';
import { Briefcase, FileText, Languages, Mail, Moon, Rss, Sun, Terminal, User } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const destinations = [
  { id: 'projects', icon: Briefcase, en: 'Work', ar: 'المشاريع' },
  { id: 'about', icon: User, en: 'About', ar: 'عني' },
  { id: 'experience', icon: FileText, en: 'Experience & CV', ar: 'الخبرة والسيرة' },
  { id: 'sandbox', icon: Terminal, en: 'Try a Product Decision', ar: 'جرّب قرارًا' },
  { id: 'practical-ai', icon: Rss, en: 'Practical AI & Product', ar: 'المحتوى المهني' },
  { id: 'contact', icon: Mail, en: 'Contact', ar: 'تواصل' },
];

export function Navigation() {
  const { theme, toggleTheme, language, toggleLanguage } = useAppContext();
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
        <a className="portfolio-brand" href="#hero" lang="en" dir="ltr" aria-label="Ahmed Abdulkarem">
          <span className="brand-wordmark">
            <span className="brand-first">Ahmed</span>{' '}
            <span className="brand-last">Abdulkarem</span>
          </span>
        </a>
        <nav className="portfolio-nav" aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}>
          {destinations.map(({ id, icon: Icon, en, ar: labelAr }) => (
            <a key={id} href={'#' + id} aria-current={activeSection === id ? 'location' : undefined}>
              <span className="nav-icon"><Icon size={20} aria-hidden="true" /></span>
              <span>{ar ? labelAr : en}</span>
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
