import { useState } from 'react';
import { getProjects } from '@/data';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Target, TrendingUp, Layers, ExternalLink } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

export function FeaturedProjects() {
  const { language, t } = useAppContext();
  const PROJECTS = getProjects(language);
  const [activeItem, setActiveItem] = useState<string | null>('p0');

  return (
    <section id="projects" className="py-20 px-6 max-w-4xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4">{t('projects.title')}</h2>
        <p className="text-zinc-600 dark:text-zinc-400">{t('projects.subtitle')}</p>
      </div>

      <Accordion value={activeItem} onValueChange={setActiveItem}>
        {PROJECTS.map((project) => (
          <AccordionItem key={project.id} value={project.id}>
            <AccordionTrigger>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 text-left">
                {project.logoUrl && (
                  <div className={cn(
                    "shrink-0 flex items-center justify-center bg-white rounded-lg border border-zinc-200 dark:border-none p-2 shadow-sm dark:bg-white/95",
                    project.id === 'p5' ? "w-40 h-16" : "w-32 h-12"
                  )}>
                    <img src={project.logoUrl} alt={`${project.title} logo`} className={cn("object-contain", project.id === 'p5' ? "max-h-14 max-w-full" : "max-h-full max-w-full")} />
                  </div>
                )}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{project.title}</span>
                    {project.isPersonalProject && (
                      <Badge variant="outline" className="text-[10px] font-bold uppercase px-1.5 py-0 border-purple-200 text-purple-700 dark:border-purple-800 dark:text-purple-400">{t('projects.personal')}</Badge>
                    )}
                  </div>
                  <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400 hidden md:inline-block">—</span>
                  <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">{project.focus}</span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="pt-2 pb-6 space-y-6">
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                {project.role && (
                  <div className="mt-4 p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50">
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{project.role}</h4>
                    {project.roleDescription && (
                      <ul className="space-y-1">
                        {project.roleDescription.map((desc, idx) => (
                          <li key={idx} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-2">
                            <span className="text-blue-500 mt-1 shrink-0">•</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      <Target className="w-4 h-4 text-blue-500" />
                      {t('projects.metrics')}
                    </div>
                    <ul className="space-y-2">
                      {project.metrics.map((metric, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                          <TrendingUp className="w-3.5 h-3.5 mt-0.5 text-zinc-400 shrink-0" />
                          <span>{metric}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      <Layers className="w-4 h-4 text-purple-500" />
                      {t('projects.tech')}
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map((tech, idx) => (
                        <Badge key={idx} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                    
                    {project.websiteUrl && (
                      <div className="pt-2">
                        <a 
                          href={project.websiteUrl.startsWith('http') ? project.websiteUrl : `https://${project.websiteUrl}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <ExternalLink className="w-4 h-4" />
                          {t('projects.visit')}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
