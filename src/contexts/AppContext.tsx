import React, { createContext, useContext, useState, useEffect } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'ar';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.skills': 'Skills',
    'nav.projects': 'Case Studies',
    'nav.sandbox': 'AI Sandbox',
    'hero.status': 'Available for Lead/Principal PM & PO Roles',
    'hero.title': 'Product Manager |',
    'hero.subtitle': 'Digital Growth & Operations',
    'hero.experience': '(5+ Years)',
    'hero.description': 'Bridging the gap between technical architecture and product vision. Specializing in AI agent systems, full lifecycle management, and scalable digital platforms.',
    'hero.resume': 'Download ATS Resume',
    'hero.whatsapp': 'WhatsApp Contact',
    'hero.linkedin': 'LinkedIn Profile',
    'hero.ai': 'Talk to My AI Persona',
    'skills.title': 'Skill Matrix',
    'skills.subtitle': 'A comprehensive overview of my technical and management capabilities.',
    'skills.all': 'All',
    'projects.title': 'Featured Systems & Case Studies',
    'projects.subtitle': 'Deep dives into architectural decisions and product outcomes.',
    'projects.metrics': 'Key Metrics',
    'projects.tech': 'Tech Stack',
    'projects.visit': 'Visit Website',
    'projects.personal': 'Personal',
    'sandbox.title': 'Future Skills & AI Sandbox',
    'sandbox.subtitle': 'Interactive micro-apps and proof-of-concepts exploring AI workflows and systems architecture.',
    'sandbox.workflow': 'Workflow AI',
    'sandbox.architecture': 'Architecture',
    'sandbox.playground': 'Playground',
    'sandbox.placeholder1': 'Interactive Canvas Placeholder',
    'sandbox.placeholder2': 'Architecture Diagram Placeholder',
    'sandbox.placeholder3': 'LLM Injector Slot',
    'sandbox.aiTitle': 'AI Workflow Builder Simulator',
    'sandbox.aiDesc': 'An interactive canvas UI visualizing n8n and AI Agent logic flows. Connect nodes to simulate automated decision making.',
    'sandbox.archTitle': 'System Architecture Previewer',
    'sandbox.archDesc': 'Interactive diagrams switching between Angular frontends, Node.js microservices, and Supabase edge architecture.',
    'sandbox.playTitle': 'Experimental AI Playground',
    'sandbox.playDesc': 'A clean component slot optimized to inject future LLM micro-demos and prompt engineering tests seamlessly.',
    'chatbot.title': 'AI Recruiter Assistant',
    'chatbot.subtitle': "Ahmed's Digital Persona",
    'chatbot.placeholder': 'Ask a question...',
    'chatbot.greeting': "Hi! I'm Ahmed's AI Persona. I can answer questions about his experience, tech stack, and case studies. What would you like to know?",
    'chatbot.q1': "What is Ahmed's experience with SAP integrations?",
    'chatbot.q2': "How does Ahmed approach Product Vision and Roadmaps?",
    'chatbot.q3': "Show me Ahmed's technical stack for AI agents.",
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.skills': 'المهارات',
    'nav.projects': 'دراسات الحالة',
    'nav.sandbox': 'مختبر الذكاء الاصطناعي',
    'hero.status': 'متاح لأدوار مدير منتج أو مالك منتج قيادي',
    'hero.title': 'مدير منتجات |',
    'hero.subtitle': 'النمو الرقمي والعمليات',
    'hero.experience': '(+٥ سنوات)',
    'hero.description': 'سد الفجوة بين البنية التقنية ورؤية المنتج. متخصص في أنظمة وكلاء الذكاء الاصطناعي، وإدارة دورة الحياة الكاملة، والمنصات الرقمية القابلة للتوسع.',
    'hero.resume': 'تحميل السيرة الذاتية',
    'hero.whatsapp': 'التواصل عبر واتساب',
    'hero.linkedin': 'حساب لينكد إن',
    'hero.ai': 'تحدث مع مساعدي الذكي',
    'skills.title': 'مصفوفة المهارات',
    'skills.subtitle': 'نظرة شاملة على قدراتي التقنية والإدارية.',
    'skills.all': 'الكل',
    'projects.title': 'الأنظمة ودراسات الحالة',
    'projects.subtitle': 'نظرة عميقة على القرارات المعمارية ونتائج المنتجات.',
    'projects.metrics': 'المقاييس الرئيسية',
    'projects.tech': 'التقنيات المستخدمة',
    'projects.visit': 'زيارة الموقع',
    'projects.personal': 'شخصي',
    'sandbox.title': 'مهارات المستقبل ومختبر الذكاء الاصطناعي',
    'sandbox.subtitle': 'تطبيقات مصغرة تفاعلية ونماذج مبدئية لاستكشاف سير عمل الذكاء الاصطناعي وهيكلة الأنظمة.',
    'sandbox.workflow': 'سير عمل الذكاء الاصطناعي',
    'sandbox.architecture': 'هيكلة الأنظمة',
    'sandbox.playground': 'المختبر',
    'sandbox.placeholder1': 'مساحة تفاعلية',
    'sandbox.placeholder2': 'مساحة رسم معماري',
    'sandbox.placeholder3': 'مساحة دمج النماذج اللغوية',
    'sandbox.aiTitle': 'محاكي بناء سير عمل الذكاء الاصطناعي',
    'sandbox.aiDesc': 'واجهة تفاعلية لتصور مسارات n8n ووكلاء الذكاء الاصطناعي. قم بتوصيل العقد لمحاكاة اتخاذ القرار الآلي.',
    'sandbox.archTitle': 'معاينة هيكلة الأنظمة',
    'sandbox.archDesc': 'رسوم بيانية تفاعلية للتبديل بين واجهات Angular وخدمات Node.js وهيكلة Supabase.',
    'sandbox.playTitle': 'مختبر الذكاء الاصطناعي التجريبي',
    'sandbox.playDesc': 'مساحة نظيفة محسنة لدمج النماذج اللغوية المصغرة واختبارات هندسة الأوامر بسلاسة.',
    'chatbot.title': 'المساعد الذكي للمسؤولين',
    'chatbot.subtitle': 'شخصية أحمد الرقمية',
    'chatbot.placeholder': 'اسأل سؤالاً...',
    'chatbot.greeting': 'مرحباً! أنا شخصية أحمد الرقمية. يمكنني الإجابة على أسئلة حول خبرته، وتقنياته، ودراسات الحالة. ماذا تريد أن تعرف؟',
    'chatbot.q1': 'ما هي خبرة أحمد في تكامل أنظمة SAP؟',
    'chatbot.q2': 'كيف يتعامل أحمد مع رؤية المنتج وخارطة الطريق؟',
    'chatbot.q3': 'أرني التقنيات التي يستخدمها أحمد لوكلاء الذكاء الاصطناعي.',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return (saved as Theme) || 'dark';
    }
    return 'dark';
  });
  
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      return (saved as Language) || 'en';
    }
    return 'en';
  });

  const applyTheme = (newTheme: Theme) => {
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const applyLanguage = (newLang: Language) => {
    localStorage.setItem('language', newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  useEffect(() => {
    applyTheme(theme);
  }, []); // Only run on mount, rest is handled in toggle

  useEffect(() => {
    applyLanguage(language);
  }, []); // Only run on mount, rest is handled in toggle

  const toggleTheme = () => {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(prev => {
        const next = prev === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        return next;
      });
      return;
    }
    document.startViewTransition(() => {
      flushSync(() => {
        setTheme(prev => {
          const next = prev === 'dark' ? 'light' : 'dark';
          applyTheme(next);
          return next;
        });
      });
    });
  };

  const toggleLanguage = () => {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLanguage(prev => {
        const next = prev === 'en' ? 'ar' : 'en';
        applyLanguage(next);
        return next;
      });
      return;
    }
    document.startViewTransition(() => {
      flushSync(() => {
        setLanguage(prev => {
          const next = prev === 'en' ? 'ar' : 'en';
          applyLanguage(next);
          return next;
        });
      });
    });
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, language, toggleLanguage, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
