/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SkillMatrix } from '@/components/SkillMatrix';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { Sandbox } from '@/components/Sandbox';
import { AIChatbot } from '@/components/AIChatbot';
import { useAppContext } from '@/contexts/AppContext';

export default function App() {
  const { t, language } = useAppContext();

  useEffect(() => {
    // Inject JSON-LD structured data for SEO & AI indexing
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "name": "Ahmed",
          "jobTitle": t('hero.title') + " | " + t('hero.subtitle'),
          "description": t('hero.description'),
          "url": window.location.href,
          "sameAs": [
            "https://wa.me/966566325499",
            "https://www.linkedin.com/in/ahmed-abdul-karem-a32aa0284/"
          ]
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ahmed Abdulkarem Portfolio",
          "applicationCategory": "DeveloperApplication",
          "description": "Interactive technical portfolio featuring AI sandbox and simulated recruiter assistant.",
          "operatingSystem": "Web"
        }
      ]
    });
    document.head.appendChild(script);

    return () => script.remove();
  }, [t]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-app">
        <a className="skip-link" href="#content">{language === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
        <Navigation />
        <main id="content" tabIndex={-1}>
          <Hero />
          <hr className="section-divider" />
          <FeaturedProjects />
          <hr className="section-divider" />
          <SkillMatrix />
          <hr className="section-divider" />
          <Sandbox />
        </main>
        <hr className="section-divider" />
        <footer className="portfolio-footer">{language === 'ar' ? 'أحمد عبد الكريم' : 'Ahmed Abdulkareem'}</footer>
        <AIChatbot />
      </div>
    </MotionConfig>
  );
}
