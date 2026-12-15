import { Button } from '@/components/ui/Button';
import { FileText, MessageCircle, Bot, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '@/contexts/AppContext';

export function Hero() {
  const { t } = useAppContext();

  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 flex flex-col items-center max-w-3xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full"></div>
          <img
            src="https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/Profile%20Picture.png"
            alt="Ahmed - Lead of Digital Products"
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-zinc-100 dark:border-zinc-800/80 shadow-xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-zinc-700 dark:text-zinc-300">{t('hero.status')}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 pb-2 text-zinc-950 dark:text-zinc-50 leading-tight">
          <span className="inline-block">
            {t('hero.title')}
          </span>{' '}
          <br className="hidden md:block" />
          <span className="inline-block text-indigo-600 dark:text-indigo-400">
            {t('hero.subtitle')}
          </span>{' '}
          <span className="text-zinc-500 dark:text-zinc-400 font-light text-2xl md:text-4xl align-middle inline-block whitespace-nowrap">
            {t('hero.experience')}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 w-full sm:w-auto">
          <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2" asChild>
            <a href="https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/Ahmed%20Abdulkarem.CV%20.pdf" target="_blank" rel="noopener noreferrer">
              <FileText className="w-4 h-4" />
              {t('hero.resume')}
            </a>
          </Button>
          
          <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2" asChild>
            <a href="https://wa.me/966566325499" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 text-indigo-500" />
              {t('hero.whatsapp')}
            </a>
          </Button>

          <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2" asChild>
            <a href="https://www.linkedin.com/in/ahmed-abdul-karem-a32aa0284/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 text-blue-500" />
              {t('hero.linkedin')}
            </a>
          </Button>

          <Button variant="ghost" size="lg" className="w-full sm:w-auto gap-2 text-blue-600 dark:text-blue-400" asChild>
            <a href="#ai-recruiter">
              <Bot className="w-4 h-4" />
              {t('hero.ai')}
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
