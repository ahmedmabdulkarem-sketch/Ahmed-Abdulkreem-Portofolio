import { ArrowRight, Check, Download, FileText, Instagram, Linkedin, MessageSquare, Package, Send, Truck, Workflow } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useAppContext } from '@/contexts/AppContext';
import { asset, cases, choices, cv, instagram, linkedin, roles, tiktok } from '@/portfolioContent';

function TikTokIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 3h2.8c.3 2.1 1.6 3.4 3.7 3.8v2.8a7 7 0 0 1-3.7-1.2v6.2a5.7 5.7 0 1 1-5.7-5.7h.8v3a2.8 2.8 0 1 0 2.1 2.7V3Z" /></svg>;
}

function CaseGraphic({ id }: { id: string }) {
  const icons = id === 'towa-logistics' ? [Package, Truck, Check] : id === 'madar' ? [MessageSquare, Send, Check] : [FileText, Workflow, Check];
  const logo = id === 'towa-logistics' ? 'towa-logo.png' : id === 'madar' ? 'madar-logo.png' : null;

  return (
    <div className="case-graphic" data-project={id} aria-hidden="true">
      {logo && <span className="case-logo"><img src={asset(logo)} alt="" width="120" height="44" loading="lazy" /></span>}
      <div className="case-diagram">
        {icons.map((Icon, index) => <span key={index}><Icon size={21} />{index < icons.length - 1 && <ArrowRight className="case-arrow" size={14} />}</span>)}
      </div>
    </div>
  );
}

export function Work() {
  const ar = useAppContext().language === 'ar';
  const l = ar ? 1 : 0;
  const [filter, setFilter] = useState('all');
  const filters = [['all', 'All', 'الكل'], ['operations', 'Digital Operations', 'عمليات رقمية'], ['marketing', 'Product Marketing', 'تسويق المنتج']];
  const visibleCases = cases.filter(item => filter === 'all' || filter === item.category);
  const pendingCase = useRef<string | null>(null);

  useEffect(() => {
    const revealCase = () => {
      const id = window.location.hash.slice(1);
      if (cases.some(item => item.id === id) && !document.getElementById(id)) {
        pendingCase.current = id;
        setFilter('all');
      }
    };
    window.addEventListener('hashchange', revealCase);
    return () => window.removeEventListener('hashchange', revealCase);
  }, []);

  useEffect(() => {
    if (filter !== 'all' || !pendingCase.current) return;
    document.getElementById(pendingCase.current)?.scrollIntoView();
    pendingCase.current = null;
  }, [filter]);

  const changeFilter = (value: string) => {
    const currentCase = cases.find(item => '#' + item.id === window.location.hash);
    if (currentCase && value !== 'all' && currentCase.category !== value) {
      window.history.replaceState(null, '', '#projects');
    }
    setFilter(value);
  };

  return (
    <section id="projects" className="editorial-section">
      <div>
        <h2>{ar ? 'مشاريع مختارة' : 'Selected work'}</h2>
        <p>{ar ? 'ما المشكلة؟ ما دوري؟ وما القرار الذي وجّه العمل؟ اختر مشروعًا لترى التفاصيل.' : 'What problem was the team solving? What was my role? What decision shaped the work? Open a project to see the details.'}</p>
      </div>
      <div className="work-filters" role="group" aria-label={ar ? 'تصفية المشاريع' : 'Filter work'}>
        {filters.map(([value, en, arabic]) => <Button key={value} variant={filter === value ? 'secondary' : 'outline'} aria-pressed={filter === value} onClick={() => changeFilter(value)}>{ar ? arabic : en}</Button>)}
      </div>
      <div className="work-grid">
        {visibleCases.map(item => (
          <article className="md-surface case-card" key={item.id} id={item.id}>
            <CaseGraphic id={item.id} />
            <h3>{item.title[l]}</h3>
            <p className="case-subtitle">{item.subtitle[l]}</p>
            <dl>
              <dt>{ar ? 'التحدي' : 'Challenge'}</dt><dd>{item.challenge[l]}</dd>
              <dt>{ar ? 'دوري' : 'My role'}</dt><dd>{item.role[l]}</dd>
              <dt>{ar ? 'ما يعرضه المشروع' : 'What the project shows'}</dt><dd>{item.summary[l]}</dd>
            </dl>
            <details>
              <summary>{item.action[l]}</summary>
              {item.stages ? (
                <>
                  <ol className="journey">{item.stages[l].map(stage => <li key={stage}>{stage}</li>)}</ol>
                  <p>{ar ? 'رسم توضيحي بمراحل عامة، دون إجراءات أو سجلات داخلية.' : 'Illustrative workflow with generic stages and no internal records or procedures.'}</p>
                </>
              ) : (
                <dl className="messaging-example">
                  <dt>{ar ? 'قبل' : 'Before'}</dt><dd>{ar ? 'لوحة لمتابعة الشحنات.' : 'Shipment tracking dashboard.'}</dd>
                  <dt>{ar ? 'بعد' : 'After'}</dt><dd>{ar ? 'اعرف آخر حالة لكل شحنة من شاشة واحدة.' : 'See the latest status of each shipment in one place.'}</dd>
                  <dd>{ar ? 'مثال توضيحي مستقل.' : 'Illustrative example.'}</dd>
                </dl>
              )}
              {item.id === 'towa-logistics' && <a className="text-link" href="https://logistics.towa.com.sa/">{ar ? 'عن طوى اللوجستية' : 'About Towa Logistics'}</a>}
            </details>
          </article>
        ))}
      </div>
      {filter !== 'marketing' && <aside className="other-work"><h3>{ar ? 'مشاريع أخرى' : 'Other work'}</h3><p>{ar ? 'تجمع منصة طوى للصيانة والمشتريات طلبات الصيانة والشراء في مسار واحد ضمن محفظة منتجات طوى.' : 'Towa’s Maintenance & Procurement Platform brings maintenance and purchase requests into one workflow within the Towa product portfolio.'}</p></aside>}
    </section>
  );
}

export function About() {
  const ar = useAppContext().language === 'ar';

  return (
    <section id="about" className="editorial-section">
      <div><h2>{ar ? 'عني' : 'About'}</h2></div>
      <div className="editorial-prose">
        <p>{ar ? 'بدأت في الهندسة، ثم عملت في دعم العملاء والدعم التقني في Booking.com، وتطوير الأعمال في Samoon IT، وتسويق المنتجات في مدار. اليوم أقود المنتجات الرقمية والنمو في شركة طوى للتطوير.' : 'I started in engineering, then worked in customer and technical support at Booking.com, business development at Samoon IT, and product marketing at Madar. Today I lead digital products and growth at Towa Development Company.'}</p>
        <p>{ar ? 'علّمني هذا المسار أن أنظر إلى المنتج من ثلاث زوايا: من سيستخدمه، ومن سيشغّله، وما الذي تحتاج الشركة إلى تحقيقه. قبل إضافة ميزة، أسأل: ما المشكلة التي نحلها، وكيف سنعرف أن الحل نجح؟' : 'That path taught me to see a product from three perspectives: who will use it, who will run it, and what the business needs it to do. Before adding a feature, I ask: What problem are we solving, and how will we know the solution worked?'}</p>
        <h3>{ar ? 'كيف أعمل' : 'How I work'}</h3>
        <ul>
          <li>{ar ? 'أحوّل احتياجات التشغيل إلى خارطة طريق مع فرق التصميم والهندسة.' : 'I turn operational needs into a roadmap with design and engineering.'} <a className="text-link" href="#towa-logistics">{ar ? 'طوى اللوجستية' : 'Towa Logistics'}</a></li>
          <li>{ar ? 'أترجم وصف الميزة إلى فائدة واضحة للعميل وفريق المبيعات.' : 'I translate a feature description into a clear benefit for customers and sales teams.'} <a className="text-link" href="#madar">{ar ? 'مدار' : 'Madar'}</a></li>
          <li>{ar ? 'أحدد المسؤول عن كل خطوة وأعمل مع الفرق على ربط الأنظمة.' : 'I identify who owns each step and work with teams on integrations.'} <a className="text-link" href="#towa-digital-hub">{ar ? 'مركز طوى الرقمي' : 'Towa Digital Hub'}</a> · <a className="text-link" href="#automation">n8n</a></li>
        </ul>
        <p>{ar ? 'من الأدوات والأنظمة التي أعمل معها: Figma وGoogle Analytics وn8n وSAP Business One.' : 'Tools and systems I work with include Figma, Google Analytics, n8n, and SAP Business One.'}</p>
      </div>
    </section>
  );
}

export function Experience() {
  const ar = useAppContext().language === 'ar';
  const l = ar ? 1 : 0;

  return (
    <section id="experience" className="editorial-section">
      <div><h2>{ar ? 'الخبرة والسيرة الذاتية' : 'Experience & CV'}</h2></div>
      <ol className="experience-list">
        {roles.map(role => <li key={role.company[0]}><small>{role.period[l]}</small><h3>{role.company[l]}</h3><strong>{role.title[l]}</strong><p>{role.description[l]}</p></li>)}
      </ol>
      <div className="editorial-prose"><p>{ar ? 'التعليم والتطوير المهني: بكالوريوس في الهندسة المدنية وProduct Management MasterClass من مسك.' : 'Education and development: Bachelor’s degree in Civil Engineering and the Misk Product Management MasterClass.'}</p></div>
      <div className="hero-actions">
        <Button asChild><a href={cv} target="_blank" rel="noopener noreferrer"><FileText size={17} aria-hidden="true" />{ar ? 'اعرض السيرة الذاتية' : 'View CV (PDF)'}</a></Button>
        <Button asChild variant="outline"><a href={cv} download><Download size={17} aria-hidden="true" />{ar ? 'نزّل السيرة الذاتية' : 'Download CV'}</a></Button>
        <Button asChild variant="outline"><a href={linkedin}><Linkedin size={17} aria-hidden="true" />{ar ? 'اطّلع على خبرتي عبر LinkedIn' : 'See my full experience on LinkedIn'}</a></Button>
      </div>
    </section>
  );
}

export function ProductDecision() {
  const ar = useAppContext().language === 'ar';
  const l = ar ? 1 : 0;
  const [selected, setSelected] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const firstChoice = useRef<HTMLInputElement>(null);
  const workflow = ar ? ['استلام', 'تصنيف', 'توجيه'] : ['Receive', 'Classify', 'Route'];
  const workflowDetails = ar
    ? ['يصل الطلب من نقطة استقبال واحدة.', 'يحدد سير العمل نوع الطلب.', 'ينتقل الطلب إلى الفريق المسؤول للمراجعة.']
    : ['The request enters through one intake point.', 'The workflow identifies the request type.', 'The request goes to the responsible team for review.'];

  return (
    <section id="sandbox" className="editorial-section">
      <div><h2>{ar ? 'جرّب قرار منتج في ٦٠ ثانية' : 'Try a product decision in 60 seconds'}</h2></div>
      <div className="md-surface decision-card">
        <h3>{ar ? 'من المشكلة إلى القرار' : 'From problem to decision'}</h3>
        <p>{ar ? 'أنت مسؤول عن منتج لوجستي. تأخرت شحنة أسمنت، وفريق الدعم يجيب مرارًا عن السؤال نفسه: أين شحنتي؟ لديك وقت لتجربة واحدة.' : 'You own a logistics product. A cement shipment is late, and support keeps answering the same question: “Where’s my shipment?” You have time for one experiment.'}</p>
        <p className="scenario-label">{ar ? 'سيناريو تعليمي ببيانات افتراضية، وليس نتيجة مشروع حقيقي.' : 'An illustrative scenario with fictional data, not a real project result.'}</p>
        <fieldset className="decision-choices">
          <legend>{ar ? 'بماذا تبدأ؟' : 'What do you do first?'}</legend>
          {choices.map((choice, i) => <label key={choice.label[0]}><input ref={i === 0 ? firstChoice : undefined} type="radio" name="decision" checked={selected === i} onChange={() => setSelected(i)} /> {choice.label[l]}</label>)}
        </fieldset>
        <div aria-live="polite" className="decision-feedback">{selected !== null && <p key={selected} className="decision-response">{choices[selected].feedback[l]}</p>}</div>
        <div className="hero-actions">
          {selected !== null && <Button variant="secondary" onClick={() => { setSelected(null); firstChoice.current?.focus(); }}>{ar ? 'جرّب اختيارًا آخر' : 'Try another choice'}</Button>}
          <Button asChild variant="outline"><a href="#towa-logistics">{ar ? 'اقرأ عن مشروع طوى اللوجستي' : 'Read the Towa Logistics case'}</a></Button>
        </div>
      </div>
      <div className="md-surface decision-card" id="automation">
        <h3>{ar ? 'من الطلب إلى التوجيه' : 'From request to routing'}</h3>
        <p>{ar ? 'مثال توضيحي لسير عمل في n8n.' : 'An illustrative n8n workflow.'}</p>
        <div className="work-filters">{workflow.map((name, index) => <Button key={name} aria-pressed={step === index} variant={step === index ? 'secondary' : 'outline'} onClick={() => setStep(index)}>{name}</Button>)}</div>
        <div aria-live="polite"><p key={step} className="decision-response">{workflowDetails[step]}</p></div>
      </div>
    </section>
  );
}

export function ProfessionalContent() {
  const ar = useAppContext().language === 'ar';

  return (
    <section id="practical-ai" className="editorial-section">
      <div><h2>{ar ? 'الذكاء الاصطناعي والمنتجات في العمل اليومي' : 'Practical AI and product thinking for everyday work'}</h2></div>
      <div className="editorial-prose">
        <p>{ar ? 'إذا كنت تدير منشأة صغيرة في السعودية وتبدأ استخدام الأدوات الرقمية، أو تحاول تبسيط مهمة متكررة في عملك، فهذه الأمثلة لك. لا تحتاج إلى خلفية تقنية.' : 'If you run a small business in Saudi Arabia and are taking your first steps with digital tools, or you’re an employee trying to simplify a repetitive task, these examples are for you. No technical background needed.'}</p>
        <p>{ar ? 'نبدأ بموقف مألوف: طلب متأخر، أو صنف أوشك على النفاد، أو عميل يحتاج إلى متابعة. ثم نرى أين يفيد الذكاء الاصطناعي وأي القرارات تبقى بيد الفريق.' : 'We start with a familiar problem: a late order, an item running low, or a customer who needs a follow-up. Then we look at where AI can help and which decisions should stay with people.'}</p>
        <details className="md-surface decision-card"><summary>{ar ? 'إذا أوشك صنف على النفاد، هل تختار تنبيهًا أم تقريرًا أسبوعيًا؟' : 'If an item is running low, would you choose an alert or a weekly report?'}</summary>
          <p>{ar ? 'ابدأ بتنبيه عند بلوغ حد واضح حتى يتمكن الفريق من التصرف في الوقت المناسب. استخدم التقرير الأسبوعي لمراجعة الأنماط، واترك قرار الشراء للفريق.' : 'Start with a threshold alert so the team can act in time. Use the weekly report to review patterns, and leave the purchase decision with the team.'}</p>
        </details>
        <p>{ar ? 'ما المهمة التي تستغرق وقتًا طويلًا كل أسبوع؟ أرسل فكرتها دون مشاركة أسماء أو بيانات عملاء.' : 'What task takes up too much of your week? Tell me about it without sharing names or customer data.'}</p>
      </div>
      <div className="hero-actions">
        <Button asChild><a href={instagram}><Instagram size={17} aria-hidden="true" />{ar ? 'تابع على إنستغرام' : 'Follow on Instagram'}</a></Button>
        <Button asChild variant="outline"><a href={tiktok}><TikTokIcon />{ar ? 'تابع على تيك توك' : 'Follow on TikTok'}</a></Button>
      </div>
    </section>
  );
}

export function Contact() {
  const ar = useAppContext().language === 'ar';
  return (
    <section id="contact" className="editorial-section">
      <div><h2>{ar ? 'لنتحدث' : 'Let’s talk'}</h2></div>
      <div className="editorial-prose"><p>{ar ? 'إذا كنت توظّف في مجال المنتجات أو النمو، أو ترغب في مناقشة تحدٍ في تشغيل منصة للشركات، راسلني على LinkedIn. وإذا كانت لديك فكرة لمقطع عن الذكاء الاصطناعي أو تبسيط العمل اليومي، أرسلها على إنستغرام.' : 'If you’re hiring for a product or growth role, or want to discuss a B2B platform challenge, message me on LinkedIn. If you have an idea for a video about AI or making everyday work simpler, send it on Instagram.'}</p></div>
      <div className="hero-actions">
        <Button asChild><a href={linkedin}><Linkedin size={17} aria-hidden="true" />{ar ? 'راسلني على LinkedIn' : 'Message me on LinkedIn'}</a></Button>
        <Button asChild variant="outline"><a href={instagram}><Instagram size={17} aria-hidden="true" />Instagram</a></Button>
        <Button asChild variant="outline"><a href={tiktok}><TikTokIcon />TikTok</a></Button>
      </div>
    </section>
  );
}
