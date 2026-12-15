import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Card, CardContent } from '@/components/ui/Card';
import { Network, Database, Settings2 } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

export function Sandbox() {
  const { t } = useAppContext();
  const [activeTab, setActiveTab] = useState('workflow');

  return (
    <section id="sandbox" className="py-20 px-6 max-w-5xl mx-auto">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 mb-4">{t('sandbox.title')}</h2>
        <p className="text-zinc-600 dark:text-zinc-400">{t('sandbox.subtitle')}</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="workflow">{t('sandbox.workflow')}</TabsTrigger>
            <TabsTrigger value="architecture">{t('sandbox.architecture')}</TabsTrigger>
            <TabsTrigger value="playground">{t('sandbox.playground')}</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="workflow">
          <Card className="border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/10">
            <CardContent className="p-8 sm:p-12 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-6">
                <Network className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{t('sandbox.aiTitle')}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8">
                {t('sandbox.aiDesc')}
              </p>
              <div className="w-full max-w-2xl h-64 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center bg-white/50 dark:bg-zinc-900/50">
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-500">{t('sandbox.placeholder1')}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="architecture">
          <Card className="border-blue-500/20 bg-blue-50/50 dark:bg-blue-950/10">
            <CardContent className="p-8 sm:p-12 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-6">
                <Database className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{t('sandbox.archTitle')}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8">
                {t('sandbox.archDesc')}
              </p>
              <div className="w-full max-w-2xl h-64 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center bg-white/50 dark:bg-zinc-900/50">
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-500">{t('sandbox.placeholder2')}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="playground">
          <Card className="border-purple-500/20 bg-purple-50/50 dark:bg-purple-950/10">
            <CardContent className="p-8 sm:p-12 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center mb-6">
                <Settings2 className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{t('sandbox.playTitle')}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-8">
                {t('sandbox.playDesc')}
              </p>
              <div className="w-full max-w-2xl h-64 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center bg-white/50 dark:bg-zinc-900/50">
                <span className="text-sm font-medium text-zinc-500 dark:text-zinc-500">{t('sandbox.placeholder3')}</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  );
}
