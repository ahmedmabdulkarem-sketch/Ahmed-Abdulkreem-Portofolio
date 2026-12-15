/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { SkillMatrix } from '@/components/SkillMatrix';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { Sandbox } from '@/components/Sandbox';
import { AIChatbot } from '@/components/AIChatbot';
import { useAppContext } from '@/contexts/AppContext';

export default function App() {
  const { t } = useAppContext();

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

    return () => {
      document.head.removeChild(script);
    };
  }, [t]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 selection:bg-indigo-500/30 selection:text-indigo-900 dark:selection:text-indigo-100 font-sans pb-20 md:pb-0 overflow-x-hidden">
      <Navigation />
      
      <main id="hero" className="flex flex-col">
        <Hero />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />
        <SkillMatrix />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />
        <FeaturedProjects />
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />
        <Sandbox />
      </main>

      <AIChatbot />
    </div>
  );
}
