import { Project, Skill } from './types';

export const getSkills = (lang: 'en' | 'ar'): Skill[] => {
  const isAr = lang === 'ar';
  const catPM = isAr ? 'إدارة المنتجات والمشاريع' : 'Product & Project Management';
  const catAI = isAr ? 'الذكاء الاصطناعي والأتمتة' : 'AI & Automation';
  const catArch = isAr ? 'الهيكلة التقنية' : 'Technical Architecture';
  const catData = isAr ? 'تحليل البيانات والأدوات' : 'Data Analytics & Tools';

  return [
    // Product & Project Management
    { id: 's1', category: catPM, name: isAr ? 'رؤية المنتج وخارطة الطريق' : 'Product Vision & Roadmap', level: 'Expert' },
    { id: 's2', category: catPM, name: isAr ? 'إدارة دورة الحياة الكاملة' : 'Full Lifecycle Management', level: 'Expert' },
    { id: 's3', category: catPM, name: isAr ? 'الهيكلة التقنية' : 'Technical Architecture', level: 'Advanced' },
    { id: 's4', category: catPM, name: isAr ? 'أجايل/سكروم' : 'Agile/Scrum', level: 'Expert' },
    { id: 's5', category: catPM, name: isAr ? 'القيادة المشتركة بين التخصصات' : 'Cross-Functional Leadership', level: 'Expert' },
    
    // AI & Automation
    { id: 's6', category: catAI, name: isAr ? 'هيكلة وكلاء الذكاء الاصطناعي' : 'AI Agent Architecture', level: 'Advanced' },
    { id: 's7', category: catAI, name: 'n8n', level: 'Advanced' },
    { id: 's8', category: catAI, name: isAr ? 'أتمتة العمليات' : 'Process Automation', level: 'Expert' },
    { id: 's9', category: catAI, name: isAr ? 'أنظمة الوكلاء المتعددة' : 'Multi-Agent Systems', level: 'Intermediate' },
    { id: 's10', category: catAI, name: isAr ? 'هندسة الأوامر' : 'Prompt Engineering', level: 'Advanced' },
    { id: 's11', category: catAI, name: isAr ? 'تكامل واجهات برمجة التطبيقات' : 'API Integrations', level: 'Expert' },

    // Technical Architecture
    { id: 's12', category: catArch, name: 'Angular', level: 'Advanced' },
    { id: 's13', category: catArch, name: 'Node.js', level: 'Advanced' },
    { id: 's14', category: catArch, name: 'Supabase', level: 'Advanced' },
    { id: 's15', category: catArch, name: isAr ? 'تكامل SAP Business One' : 'SAP Business One Integration', level: 'Advanced' },
    { id: 's16', category: catArch, name: 'SQL/NoSQL', level: 'Expert' },

    // Data Analytics & Tools
    { id: 's17', category: catData, name: 'Power BI', level: 'Advanced' },
    { id: 's18', category: catData, name: 'Google Analytics', level: 'Expert' },
    { id: 's19', category: catData, name: 'Figma', level: 'Advanced' },
    { id: 's20', category: catData, name: 'MS Visio', level: 'Advanced' },
    { id: 's21', category: catData, name: 'HubSpot', level: 'Expert' },
    { id: 's22', category: catData, name: 'Zoho CRM', level: 'Expert' },
    { id: 's23', category: catData, name: 'Salesforce', level: 'Advanced' },
  ];
};

export const getProjects = (lang: 'en' | 'ar'): Project[] => {
  const isAr = lang === 'ar';
  return [
    {
      id: 'p0',
      title: isAr ? 'منصة طوى اللوجستية' : 'Towa Logistics Platform',
      focus: isAr ? 'إدارة اللوجستيات والأساطيل الشاملة' : 'Comprehensive Logistics & Fleet Management',
      description: isAr ? 'نظام بيئي متكامل لإدارة اللوجستيات، وتحسين عمليات الأسطول وتبسيط عمليات سلسلة التوريد.' : 'A complete ecosystem for logistics management, optimizing fleet operations and streamlining supply chain operations.',
      techStack: ['Angular', 'Node.js', 'Supabase', 'SAP Business One'],
      metrics: [isAr ? 'تحسين العمليات اللوجستية' : 'Optimized logistics operations', isAr ? 'تبسيط سلسلة التوريد' : 'Streamlined supply chain'],
      logoUrl: 'https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20logos/Logo-01.png',
      websiteUrl: 'https://logistics.towa.com.sa/'
    },
    {
      id: 'p2',
      title: isAr ? 'مركز طوى الرقمي' : 'Towa Digital Hub',
      focus: isAr ? 'المحور المركزي لجميع علاقات الموظفين والطلبات والاتصالات الداخلية.' : 'Central hub for all employee relations, requests, and internal communications.',
      description: isAr ? 'مساحة عمل رقمية متكاملة تتميز بالخدمة الذاتية للموظفين (الإجازات والرواتب)، وإدارة المزايا، والهيكل التنظيمي. تعمل المنصة على تبسيط التواصل مع الموارد البشرية، وتعزيز الشفافية في تقييم الأداء والتطور المهني، وتوفير وصول مركزي للتطبيقات، والأخبار، وأكاديمية طوى.' : 'A comprehensive digital workspace featuring Employee Self-Service (leaves, salaries), Benefits Management, and an Organizational Structure viewer. It streamlines HR communication, enhances transparency in performance evaluations, and centralizes access to company apps, news, and the Towa Academy.',
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Power BI'],
      metrics: [isAr ? 'تبسيط التواصل الإداري مع الموارد البشرية' : 'Streamlined HR & Employee communication', isAr ? 'تسهيل الوصول للخدمات الذاتية وإدارة الحضور' : 'Centralized access for attendance and self-services']
    },
    {
      id: 'p1',
      title: isAr ? 'منصة طوى للصيانة والمشتريات' : 'Towa Maintenance & Procurement Platform',
      focus: isAr ? 'نظام إدارة طلبات الصيانة وعمليات الشراء والمشتريات.' : 'System for managing maintenance requests, purchasing operations, and procurement.',
      description: isAr ? 'هذا النظام هو العمود الفقري لاستدامة أصول الشركة، حيث يربط بين احتياجات الصيانة وعمليات الشراء لضمان استمرارية العمل دون انقطاع.' : 'This system is the backbone for the sustainability of company assets, linking maintenance needs with purchasing operations to ensure uninterrupted business continuity.',
      techStack: ['Angular', 'Node.js', 'Supabase', 'SAP Business One'],
      metrics: [isAr ? 'تسريع الاستجابة لطلبات الصيانة الطارئة والدورية' : 'Accelerated response to maintenance requests', isAr ? 'حوكمة عمليات الشراء وضمان أفضل العروض' : 'Governance of purchasing and ensuring best offers', isAr ? 'إطالة عمر الأصول من خلال المتابعة الدقيقة' : 'Prolonged asset lifespan through precise tracking']
    },
    {
      id: 'p4',
      title: isAr ? 'منصة مدار اللوجستية' : 'Madar Logistics Platform',
      focus: isAr ? 'منصة رقمية شاملة لإدارة اللوجستيات والشحنات' : 'Comprehensive digital platform for logistics and shipment management',
      description: isAr ? 'تعمل المنصة على إحداث ثورة في إدارة اللوجستيات من خلال تقديم مجموعة شاملة من الخدمات المؤتمتة، مما يوفر رؤية دقيقة من البداية للنهاية. تربط المنصة بين المرسلين ومزودي الأساطيل والمستلمين لتبسيط العمليات وتحسين التكاليف.' : 'A digital platform revolutionizing logistics management by offering a comprehensive suite of automated services for efficient shipment handling and gate-to-gate visibility. It connects senders, fleet providers, and receivers to streamline operations and optimize costs.',
      techStack: ['AI', 'Machine Learning', 'Logistics Management', 'Real-time Tracking'],
      metrics: [isAr ? 'تقليل التكاليف التشغيلية' : 'Reduced operational costs', isAr ? 'تحسين كفاءة أداء الأعمال' : 'Enhanced business performance efficiency', isAr ? 'رؤية وتحكم على مدار الساعة' : '24/7 visibility and control'],
      role: isAr ? 'مساعد مدير تسويق المنتجات | مدار اللوجستية | الرياض، السعودية (مايو 2025 - مايو 2026)' : 'Associate Product Marketing Manager | Madar Logistics | Riyadh, Saudi Arabia (May 2025 – May 2026)',
      roleDescription: [
        isAr ? 'إدارة إطلاق الميزات من خلال مواد المبيعات عالية التأثير والأصول الرقمية.' : 'Managed feature launches with high-impact sales collateral and digital assets.',
        isAr ? 'ترجمة منطق المنتجات التقنية إلى عروض تقديمية مقنعة لفريق المبيعات.' : 'Translated technical product logic into persuasive presentations for the sales team.'
      ],
      logoUrl: 'https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/Madar%20logo.png',
      websiteUrl: 'https://madarplatform.com/'
    },
    {
      id: 'p5',
      title: isAr ? 'إيفنتكس' : 'Eventicx',
      focus: isAr ? 'منصة وتطبيق لحجوزات القاعات وأماكن الفعاليات في السعودية' : 'Platform and App for Booking Halls and Event Spaces in Saudi Arabia',
      description: isAr ? 'سوق شامل لاكتشاف وحجز القاعات (أفراح، مؤتمرات، مساحات عمل، وغرف اجتماعات) بكل التفاصيل والتقييمات. يوفر حجزاً فورياً، ودفعاً آمناً، وتواصلاً مباشراً وسلساً مع أصحاب القاعات لضمان تجربة مثالية.' : 'A comprehensive marketplace to discover and book event spaces (wedding halls, conferences, co-working spaces, and meeting rooms) with full details and reviews. It provides instant booking, secure payment, and seamless direct communication with venue owners for an optimal experience.',
      techStack: ['Marketplace', 'Booking System', 'Real-time Availability', 'Secure Payment'],
      metrics: [isAr ? 'حجز فوري ودفع آمن' : 'Instant booking and secure payment', isAr ? 'تواصل سلس مع أصحاب القاعات' : 'Seamless communication with venue owners', isAr ? 'سوق شامل بجميع التفاصيل' : 'Comprehensive marketplace with full details'],
      websiteUrl: 'https://Eventicx.com',
      logoUrl: 'https://tpkeuwuvsdxfedzvvhtm.supabase.co/storage/v1/object/public/Public%20General/original-brand-name.png',
      isPersonalProject: true
    },
    {
      id: 'p3',
      title: 'Arvy HOME',
      focus: isAr ? 'منصة تجارة إلكترونية للأثاث الفاخر والتصنيع حسب الطلب' : 'Premium Furniture E-commerce & Bespoke Manufacturing Platform',
      description: isAr ? 'منصة للتجارة الإلكترونية متخصصة في الأثاث الفاخر المصمم لأسلوب الحياة المصري الحديث. تقدم المنصة تجربة شراء سلسة وتخصيصاً كاملاً للمنتجات مع الحرفية العالية لأسلوب الحياة المصري الحديث، بالإضافة إلى إدارة شبكة الموردين والمصنعين.' : 'An e-commerce platform specializing in premium furniture designed for the modern Egyptian lifestyle. It offers a seamless shopping experience and full product customization with high craftsmanship, along with a governed supply chain network for premium workshops and manufacturers.',
      techStack: ['E-commerce', 'Bespoke Manufacturing', 'Vendor Management', 'Customization Studio'],
      metrics: [isAr ? 'تجربة شراء فاخرة مخصصة' : 'Customized premium shopping experience', isAr ? 'إدارة سلسلة التوريد للمصنعين' : 'Governed supply chain for manufacturers'],
      isPersonalProject: true
    },
    {
      id: 'p6',
      title: isAr ? 'مراحيب' : 'Mraheeb',
      focus: isAr ? 'نظام إدارة الفعاليات المؤسسية المتكامل لشركة طوى للتطوير' : 'Integrated Enterprise Event Management System for Tawa Development Company',
      description: isAr ? 'مراحيب هو المنصة المركزية لإدارة جميع الفعاليات والمؤتمرات والاجتماعات الكبرى في شركة طوى، مما يضمن تجربة سلسة للمنظمين والحضور على حد سواء.' : 'Mraheeb is the central platform for managing all major events, conferences, and meetings at Tawa, ensuring a seamless experience for both organizers and attendees.',
      techStack: ['Event Management', 'Attendee Registration', 'Venue Management', 'Analytics Reports'],
      metrics: [isAr ? 'أتمتة عمليات التسجيل وتأكيد الحضور.' : 'Automating registration and attendance confirmation.', isAr ? 'تحسين كفاءة إدارة القاعات والموارد اللوجستية.' : 'Improving efficiency in managing halls and logistical resources.', isAr ? 'توفير تقارير تحليلية دقيقة حول نجاح الفعاليات.' : 'Providing accurate analytical reports on event success.'],
      websiteUrl: 'https://mraheeb.com/'
    }
  ];
};

