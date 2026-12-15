import { useState, useRef, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Bot, User, Send, X, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '@/types';
import { useAppContext } from '@/contexts/AppContext';

// Simulated AI responses based on common recruiter questions
const simulateAIResponse = (query: string, lang: 'en' | 'ar'): string => {
  const lowerQuery = query.toLowerCase();
  const isAr = lang === 'ar';
  
  if (lowerQuery.includes('sap') || lowerQuery.includes('ساب')) {
    return isAr 
      ? "يتمتع أحمد بخبرة واسعة في دمج أنظمة المؤسسات المعقدة. في منصة طوى للصيانة، نجح في إدارة التكامل بين تطبيق Node.js/Angular المخصص و SAP Business One، مما يضمن تدفق البيانات الآلي والقضاء على أخطاء الإدخال اليدوي."
      : "Ahmed has extensive experience integrating complex enterprise systems. In the Towa Maintenance Platform, he successfully managed the integration between a custom Node.js/Angular application and SAP Business One, ensuring automated data flow and zero manual entry errors.";
  }
  if (lowerQuery.includes('vision') || lowerQuery.includes('roadmap') || lowerQuery.includes('رؤية') || lowerQuery.includes('خارطة')) {
    return isAr
      ? "بصفته قائد المنتجات الرقمية، يتخصص أحمد في سد الفجوة بين البنية التقنية ورؤية المنتج. يقترب من خرائط الطريق من خلال مواءمة مؤشرات الأداء الرئيسية (مثل انخفاض بنسبة 60٪ في وقت إنشاء التقارير) مع استراتيجيات هندسية قوية وقابلة للتوسع."
      : "As a Lead of Digital Products, Ahmed specializes in bridging technical architecture with product vision. He approaches roadmaps by aligning business KPIs (like the 60% decrease in report generation time at Towa) with robust, scalable engineering strategies.";
  }
  if (lowerQuery.includes('stack') || lowerQuery.includes('agent') || lowerQuery.includes('تقنيات') || lowerQuery.includes('وكيل')) {
    return isAr
      ? "تركز تقنيات وكيل الذكاء الاصطناعي لدى أحمد على أتمتة العمليات وأنظمة الوكلاء المتعددة. يستخدم أدوات مثل n8n لتنظيم سير العمل، بالإضافة إلى Node.js وتقنيات هندسة الأوامر الحديثة لبناء خطوط أنابيب آلية مرنة لاتخاذ القرار."
      : "Ahmed's AI agent stack focuses on process automation and multi-agent systems. He utilizes tools like n8n for workflow orchestration, paired with Node.js and modern prompt engineering techniques to build resilient, automated decision-making pipelines.";
  }
  return isAr
    ? "أنا الشخصية الرقمية التي تمثل أحمد. على الرغم من أنني قد لا أمتلك كل التفاصيل المحددة، إلا أنه يمكنني إخبارك بأنه مالك منتج تقني قيادي قادر للغاية يتمتع بخبرة تزيد عن 5 سنوات. هل ترغب في تحميل سيرته الذاتية أو الاتصال به مباشرة؟"
    : "I'm the AI Persona representing Ahmed. While I might not have every specific detail, I can tell you he is a highly capable Lead Technical Product Owner with 5+ years of experience. Would you like to download his resume or contact him directly?";
};

export function AIChatbot() {
  const { language, t } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset initial message when language changes
    setMessages([
      {
        id: 'initial',
        role: 'ai',
        content: t('chatbot.greeting'),
        timestamp: new Date(),
      }
    ]);
  }, [language, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI network delay
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: simulateAIResponse(text, language),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1200);
  };

  const quickQuestions = [
    t('chatbot.q1'),
    t('chatbot.q2'),
    t('chatbot.q3')
  ];

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`fixed bottom-6 ${language === 'ar' ? 'left-6' : 'right-6'} z-50`}
          >
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-zinc-900 text-zinc-50 shadow-lg hover:bg-zinc-800 transition-transform hover:scale-105 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer group"
              aria-label="Open AI Recruiter Assistant"
            >
              <Sparkles className="w-6 h-6 absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-indigo-400" />
              <MessageSquare className="w-6 h-6 group-hover:opacity-0 transition-opacity duration-300" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed bottom-6 ${language === 'ar' ? 'left-6' : 'right-6'} w-[calc(100vw-3rem)] sm:w-[400px] h-[600px] max-h-[calc(100vh-6rem)] z-50 flex flex-col shadow-2xl rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl`}
            id="ai-recruiter"
          >
            <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-800/50 bg-white dark:bg-zinc-900">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">{t('chatbot.title')}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('chatbot.subtitle')}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                  )}
                  <div
                    className={`px-4 py-2.5 rounded-2xl max-w-[80%] text-sm ${
                      msg.role === 'user'
                        ? `bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 ${language === 'ar' ? 'rounded-tl-sm' : 'rounded-tr-sm'}`
                        : `bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 ${language === 'ar' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className={`px-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center gap-1 ${language === 'ar' ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800/50">
              {messages.length === 1 && (
                <div className="flex flex-col gap-2 mb-4">
                  {quickQuestions.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(q)}
                      className={`text-xs font-medium px-3 py-2 rounded-lg bg-zinc-50 hover:bg-zinc-100 text-zinc-600 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 dark:text-zinc-300 transition-colors cursor-pointer border border-zinc-200/50 dark:border-zinc-700/50 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('chatbot.placeholder')}
                  className="flex-1 h-10 px-3 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-zinc-400 text-zinc-900 dark:text-zinc-100"
                />
                <Button type="submit" size="icon" variant="primary" disabled={!input.trim() || isTyping}>
                  <Send className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
