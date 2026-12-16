import { useState } from 'react';
import { ArrowRight, Bot, Database, Layers3, Network, Settings2, Workflow } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const demos = [
  {
    id: 'workflow', icon: Network, label: 'sandbox.workflow', title: 'sandbox.aiTitle',
    steps: [
      ['Receive', 'استقبال', 'A new request enters the workflow with its source and context.', 'يدخل طلب جديد إلى سير العمل مع مصدره وسياقه.'],
      ['Classify', 'تصنيف', 'An agent identifies the request type and chooses a route for review.', 'يحدد الوكيل نوع الطلب ويختار مسار المراجعة.'],
      ['Route', 'توجيه', 'The matching team receives the request and its classification.', 'يتلقى الفريق المختص الطلب وتصنيفه.'],
    ],
  },
  {
    id: 'architecture', icon: Database, label: 'sandbox.architecture', title: 'sandbox.archTitle',
    steps: [
      ['Interface', 'واجهة', 'The interface collects input and displays the result.', 'تجمع الواجهة المدخلات وتعرض النتيجة.'],
      ['Service', 'خدمة', 'The service validates input and applies business rules.', 'تتحقق الخدمة من المدخلات وتطبق قواعد العمل.'],
      ['Storage', 'تخزين', 'The database stores records and enforces access rules.', 'تخزن قاعدة البيانات السجلات وتطبق قواعد الوصول.'],
    ],
  },
  {
    id: 'playground', icon: Settings2, label: 'sandbox.playground', title: 'sandbox.playTitle',
    steps: [
      ['Define', 'تحديد', 'Describe who has the problem and what outcome they need.', 'حدد من يواجه المشكلة والنتيجة التي يحتاج إليها.'],
      ['Prototype', 'نموذج', 'Test the smallest version that lets someone try the core task.', 'اختبر أبسط نسخة تتيح للمستخدم تجربة المهمة الأساسية.'],
      ['Measure', 'قياس', 'Compare completion and friction against the original experience.', 'قارن إكمال المهمة والصعوبات بالتجربة الأصلية.'],
    ],
  },
] as const;

const stepIcons = [Workflow, Bot, Layers3];

export function Sandbox() {
  const { t, language } = useAppContext();
  const ar = language === 'ar';
  const [demoIndex, setDemoIndex] = useState(0);
  const [step, setStep] = useState(0);
  const demo = demos[demoIndex];

  return (
    <section id="sandbox">
      <div>
        <h2>{t('sandbox.title')}</h2>
        <p>{ar ? 'استكشف كيف تعمل الأتمتة والبنية التقنية وتجارب المنتج خطوة بخطوة.' : 'Explore automation, system architecture, and product experiments one step at a time.'}</p>
      </div>
      <div className="md-surface sandbox-shell">
        <fieldset className="demo-switch">
          <legend className="sr-only">{ar ? 'اختر عرضًا تفاعليًا' : 'Choose a demo'}</legend>
          {demos.map(({ id, label, icon: Icon }, index) => (
            <label key={id} className="demo-option">
              <input className="sr-only" type="radio" name="sandbox-demo" checked={index === demoIndex}
                onChange={() => { setDemoIndex(index); setStep(0); }} />
              <Icon size={18} aria-hidden="true" />{t(label)}
            </label>
          ))}
        </fieldset>
        <div className="demo-body">
          <div className="demo-canvas">
            {demo.steps.map((labels: readonly string[], index: number) => {
              const [enLabel, arLabel] = labels;
              const Icon = stepIcons[index];
              return (
                <div className="demo-node-wrap" key={enLabel}>
                  {index > 0 && <ArrowRight className="demo-arrow" size={20} aria-hidden="true" />}
                  <button type="button" className="demo-node" aria-pressed={step === index} onClick={() => setStep(index)}>
                    <Icon size={23} aria-hidden="true" />
                    {ar ? arLabel : enLabel}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="demo-details" aria-live="polite">
            <h3>{t(demo.title)}</h3>
            <p>{demo.steps[step][ar ? 3 : 2]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
