import { useState } from 'react';
import { ArrowDown, FileText, Linkedin, MessageCircle, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAppContext } from '@/contexts/AppContext';

export function Hero() {
  const { language, t } = useAppContext();
  const [paused, setPaused] = useState(false);
  const ar = language === 'ar';
  const motionLabel = paused
    ? (ar ? 'تشغيل حركة الخلفية' : 'Play background motion')
    : (ar ? 'إيقاف حركة الخلفية' : 'Pause background motion');

  return (
    <section id="hero" className="portfolio-hero">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />{t('hero.status')}</p>
        <h1>{ar ? 'أحمد عبد الكريم' : 'Ahmed Abdulkareem'}</h1>
        <p className="hero-role">{t('hero.title').replace(/\s*\|$/, '')} <span>{t('hero.subtitle')}</span></p>
        <p className="hero-description">{t('hero.description')}</p>
        <div className="hero-actions">
          <Button asChild size="lg"><a href="#projects"><ArrowDown size={18} aria-hidden="true" />{t('nav.projects')}</a></Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/Ahmed%20Abdulkarem.CV%20.pdf" target="_blank" rel="noopener noreferrer">
              <FileText size={18} aria-hidden="true" />{t('hero.resume')}
            </a>
          </Button>
        </div>
        <div className="hero-social">
          <Button asChild variant="ghost"><a href="https://www.linkedin.com/in/ahmed-abdul-karem-a32aa0284/" target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />{t('hero.linkedin')}</a></Button>
          <Button asChild variant="ghost"><a href="https://wa.me/966566325499" target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" />{t('hero.whatsapp')}</a></Button>
        </div>
      </div>
      <div className="hero-art" data-paused={paused}>
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="orbit orbit-outer" aria-hidden="true" />
        <div className="orbit orbit-inner" aria-hidden="true" />
        <div className="hero-portrait">
          <img src="https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/Profile%20Picture.png"
            alt={ar ? 'أحمد عبد الكريم' : 'Ahmed Abdulkareem'} width="384" height="384" fetchPriority="high" />
        </div>
        <span className="hero-experience">{t('hero.experience').replace(/[()]/g, '')}</span>
        <button type="button" className="motion-toggle" onClick={() => setPaused(!paused)} aria-label={motionLabel} title={motionLabel}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
