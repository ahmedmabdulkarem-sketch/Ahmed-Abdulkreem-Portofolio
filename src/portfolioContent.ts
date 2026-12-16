/// <reference types="vite/client" />

export const asset = (file: string) => import.meta.env.BASE_URL + 'portfolio/' + file;
export const cv = asset('ahmed-abdul-karem-cv.pdf');
export const linkedin = 'https://www.linkedin.com/in/ahmedabdulkarem/';
export const instagram = 'https://www.instagram.com/iamahmedabdulkarem/';
export const tiktok = 'https://www.tiktok.com/@iamahmedabdulkarem';

export const cases = [
  {
    id: 'towa-logistics', category: 'operations',
    title: ['Towa Logistics', 'طوى اللوجستية'],
    subtitle: ['From supply request to dispatch and finance', 'من طلب التوريد إلى التنفيذ والمالية'],
    challenge: ['How do we connect a bulk-cement supply request to shipment execution and financial follow-up?', 'كيف نربط طلب توريد الأسمنت السائب بتنفيذ الشحنة ومتابعتها ماليًا؟'],
    role: ['I led the product within Towa’s portfolio and worked with operations and engineering to prioritize the shipment workflow.', 'قدت المنتج ضمن محفظة طوى وعملت مع فريقي التشغيل والهندسة على ترتيب أولويات رحلة الشحنة.'],
    summary: ['Customer accounts, shipment tracking, the driver app, and the link between operations and finance through SAP Business One.', 'حسابات العملاء، ومتابعة الشحنات، وتطبيق السائق، وربط التشغيل والمالية عبر SAP Business One.'],
    action: ['Explore the shipment journey', 'استكشف رحلة الشحنة'],
    stages: [['Supply request', 'Dispatch and tracking', 'Financial follow-up'], ['طلب التوريد', 'التنفيذ والمتابعة', 'المتابعة المالية']],
  },
  {
    id: 'towa-digital-hub', category: 'operations',
    title: ['Towa Digital Hub', 'مركز طوى الرقمي'],
    subtitle: ['From employee request to status update', 'من تقديم طلب الموظف إلى متابعة حالته'],
    challenge: ['How can employees see where a request stands and who handles the next step?', 'كيف يعرف الموظف إلى أين وصل طلبه ومن يتولى الخطوة التالية؟'],
    role: ['I led the product within Towa’s portfolio and translated request and approval needs into a clear workflow.', 'قدت المنتج ضمن محفظة طوى وحوّلت احتياجات إدارة الطلبات والموافقات إلى مسار واضح.'],
    summary: ['Request submission, role-based review, and status tracking.', 'تقديم الطلب، ومراجعته حسب الدور، ومتابعة حالته.'],
    action: ['See an employee request journey', 'شاهد رحلة طلب موظف'],
    stages: [['Submit request', 'Review by role', 'Track status'], ['تقديم الطلب', 'المراجعة حسب الدور', 'متابعة الحالة']],
  },
  {
    id: 'madar', category: 'marketing',
    title: ['Madar', 'مدار'],
    subtitle: ['Explaining the value of a logistics feature', 'شرح قيمة ميزة لوجستية للعميل'],
    challenge: ['How can customers understand the value of a complex logistics feature without a lengthy technical explanation?', 'كيف يفهم العميل قيمة ميزة لوجستية معقدة دون شرح تقني طويل؟'],
    role: ['I translated features into customer-facing messages and worked on launch materials and sales presentations.', 'حوّلت شرح المزايا إلى رسائل تركّز على استخدام العميل، وعملت على مواد الإطلاق وعروض المبيعات.'],
    summary: ['A before-and-after example that turns a feature description into a customer benefit.', 'مثال قبل وبعد يوضح كيف يتحول وصف الميزة إلى فائدة واضحة للعميل.'],
    action: ['See the before-and-after messaging', 'شاهد مثال الرسالة قبل وبعد'],
  },
];

export const roles = [
  {
    company: ['Towa Development Company', 'طوى للتطوير'],
    title: ['Lead of Digital Products & Growth', 'قائد المنتجات الرقمية والنمو'],
    period: ['March 2026 to present', 'مارس ٢٠٢٦ إلى الآن'],
    description: ['I lead the roadmap across a product portfolio and work with design, engineering, and commercial teams on launches and adoption.', 'أقود خارطة الطريق عبر محفظة منتجات وأعمل مع فرق التصميم والهندسة والفرق التجارية على الإطلاق والتبنّي.'],
  },
  {
    company: ['Madar Logistics', 'مدار اللوجستية'],
    title: ['Associate Product Marketing Manager', 'مساعد مدير تسويق المنتج'],
    period: ['May 2025 to May 2026', 'مايو ٢٠٢٥ إلى مايو ٢٠٢٦'],
    description: ['I shaped feature messaging and worked on launch and sales materials for the Saudi market.', 'صغت رسائل المزايا وحضّرت مواد الإطلاق والمبيعات للسوق السعودي.'],
  },
  {
    company: ['Samoon IT', 'Samoon IT'],
    title: ['Business Development Executive', 'تنفيذي تطوير الأعمال'],
    period: ['June 2024 to May 2025', 'يونيو ٢٠٢٤ إلى مايو ٢٠٢٥'],
    description: ['I ran B2B discovery calls, presented SaaS solutions, and turned client needs into briefs.', 'أجريت جلسات لفهم احتياجات الشركات، وقدّمت حلول SaaS، وحوّلت المتطلبات إلى ملخصات للفريق.'],
  },
  {
    company: ['Booking.com', 'Booking.com'],
    title: ['Technical Support & Customer Operations', 'الدعم التقني وعمليات العملاء'],
    period: ['February 2022 to December 2023', 'فبراير ٢٠٢٢ إلى ديسمبر ٢٠٢٣'],
    description: ['I helped customers and partners troubleshoot platform and booking issues.', 'ساعدت العملاء والشركاء على حل مشكلات استخدام المنصة والحجوزات.'],
  },
];

export const choices = [
  {
    label: ['Add shipment status updates.', 'أضف تحديثات لحالة الشحنة.'],
    feedback: ['Status updates could reduce repeat questions if the data is reliable. Identify the source and who updates it, then pilot with a small group.', 'قد تقلل تحديثات الحالة الأسئلة المتكررة إذا كانت البيانات موثوقة. حدّد مصدر الحالة والمسؤول عن تحديثها، ثم جرّبها مع مجموعة صغيرة.'],
  },
  {
    label: ['Build a new reporting dashboard.', 'أنشئ لوحة تقارير جديدة.'],
    feedback: ['A dashboard can help once you know where work breaks down. Start by finding why the question keeps coming up and who has the answer.', 'تفيد لوحة التقارير بعد معرفة موضع التعطّل. ابدأ بفهم سبب تكرار السؤال ومن يملك الإجابة.'],
  },
  {
    label: ['Review recent cases with operations and support.', 'راجع الحالات الأخيرة مع فريقي التشغيل والدعم.'],
    feedback: ['A good starting point when the cause is unclear. Pilot one shipment status update with a small group and compare follow-up inquiries per shipment before and after.', 'بداية جيدة عندما يكون السبب غير واضح. جرّب تحديثًا واحدًا لحالة الشحنة مع مجموعة صغيرة، وقارن استفسارات المتابعة لكل شحنة قبل التجربة وبعدها.'],
  },
];
