import { useEffect, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About, Contact, Experience, ProductDecision, ProfessionalContent, Work } from '@/components/PortfolioSections';
import { useAppContext } from '@/contexts/AppContext';
import { cv, linkedin } from '@/portfolioContent';

export default function App() {
  const [paused, setPaused] = useState(false);
  const ar = useAppContext().language === 'ar';
  const name = ar ? 'أحمد عبد الكريم' : 'Ahmed Abdul Karem';
  const role = ar ? 'قائد المنتجات الرقمية والنمو' : 'Digital Products & Growth Lead';

  useEffect(() => {
    const description = ar ? 'مشاريع مختارة وخبرة في المنتجات الرقمية والنمو وتسويق المنتجات.' : 'Selected work and experience in digital products, growth, and product marketing.';
    document.title = [name, role].join(' | ');
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name, jobTitle: role, worksFor: { '@type': 'Organization', name: 'Towa Development Company' }, sameAs: [linkedin], url: window.location.origin + window.location.pathname });
    document.head.appendChild(script);

    return () => script.remove();
  }, [ar, name, role]);

  return (
    <div className="portfolio-app" data-motion-paused={paused}>
      <a className="skip-link" href="#content">{ar ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
      <Navigation />
      <main id="content" tabIndex={-1}>
        <Hero paused={paused} onToggleMotion={() => setPaused(value => !value)} />
        <hr className="section-divider" />
        <Work />
        <hr className="section-divider" />
        <About />
        <hr className="section-divider" />
        <Experience />
        <hr className="section-divider" />
        <ProductDecision />
        <hr className="section-divider" />
        <ProfessionalContent />
        <hr className="section-divider" />
        <Contact />
      </main>
      <hr className="section-divider" />
      <footer className="portfolio-footer">
        <span>{name} · {ar ? 'الرياض، السعودية' : 'Riyadh, Saudi Arabia'}</span>
        <a className="text-link" href={linkedin}>LinkedIn</a>
        <a className="text-link" href={cv} target="_blank" rel="noopener noreferrer">{ar ? 'السيرة الذاتية' : 'CV'}</a>
        <a className="text-link" href="#practical-ai">{ar ? 'المحتوى المهني' : 'Professional content'}</a>
      </footer>
    </div>
  );
}
