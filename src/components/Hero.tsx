import { ArrowDown, FileText, Linkedin, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAppContext } from '@/contexts/AppContext';
import { asset, cv, linkedin } from '@/portfolioContent';

export function Hero({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) {
  const ar = useAppContext().language === 'ar';

  return (
    <section id="hero" className="portfolio-hero">
      <div className="hero-copy">
        <h1>{ar ? 'أحمد عبد الكريم' : 'Ahmed Abdul Karem'}</h1>
        <p className="hero-role">{ar ? 'قائد المنتجات الرقمية والنمو' : 'Digital Products & Growth Lead'}</p>
        <p className="hero-value">{ar ? 'أحوّل احتياجات التشغيل إلى منتجات رقمية تستطيع الفرق استخدامها في عملها اليومي.' : 'I turn operational needs into digital products teams can use in their day-to-day work.'}</p>
        <p className="hero-description">{ar ? 'أقود المنتجات الرقمية والنمو في شركة طوى للتطوير بالرياض. أعمل مع فرق التشغيل والتصميم والهندسة على منصات للشركات، من فهم المشكلة وترتيب الأولويات إلى الإطلاق ومتابعة التبنّي.' : 'I lead digital products and growth at Towa Development Company in Riyadh. I work with operations, design, and engineering teams on B2B platforms, from understanding the problem and setting priorities to launching and tracking adoption.'}</p>
        <div className="hero-actions">
          <Button asChild size="lg"><a href="#projects"><ArrowDown size={18} aria-hidden="true" />{ar ? 'استكشف المشاريع' : 'Explore my work'}</a></Button>
          <Button asChild variant="outline" size="lg"><a href={cv} target="_blank" rel="noopener noreferrer"><FileText size={18} aria-hidden="true" />{ar ? 'اعرض السيرة الذاتية' : 'View my CV'}</a></Button>
        </div>
        <div className="hero-social">
          <Button asChild variant="ghost"><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true" />{ar ? 'تواصل معي على LinkedIn' : 'Connect on LinkedIn'}</a></Button>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="orbit orbit-outer" aria-hidden="true" />
        <div className="orbit orbit-inner" aria-hidden="true" />
        <div className="hero-portrait">
          <img src={asset('ahmed-portrait.png')}
            alt="" width="384" height="384" fetchPriority="high" />
        </div>
      </div>
      <button type="button" className="motion-toggle" onClick={onToggleMotion}
        aria-label={paused ? (ar ? 'تشغيل الحركة' : 'Resume animations') : (ar ? 'إيقاف الحركة' : 'Pause animations')}>
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
    </section>
  );
}
