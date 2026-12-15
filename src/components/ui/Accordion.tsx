import * as React from 'react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface AccordionContextValue {
  value: string | null;
  onValueChange: (value: string | null) => void;
}

const AccordionContext = React.createContext<AccordionContextValue | undefined>(undefined);

export function Accordion({
  value,
  onValueChange,
  children,
  className,
}: {
  value: string | null;
  onValueChange: (value: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <AccordionContext.Provider value={{ value, onValueChange }}>
      <div className={cn('space-y-4', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}) {
  return (
    <div className={cn('rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800/50 dark:bg-zinc-900/30 overflow-hidden', className)}>
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { itemValue: value } as any);
        }
        return child;
      })}
    </div>
  );
}

export function AccordionTrigger({
  itemValue,
  children,
  className,
}: {
  itemValue?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const context = React.useContext(AccordionContext);
  if (!context) throw new Error('AccordionTrigger must be used within Accordion');

  const isOpen = context.value === itemValue;

  return (
    <button
      type="button"
      onClick={() => context.onValueChange(isOpen ? null : (itemValue as string))}
      className={cn(
        'flex w-full items-center justify-between p-6 font-medium transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer',
        className
      )}
    >
      <div className="flex-1 text-left">{children}</div>
      <ChevronDown
        className={cn('h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200', isOpen && 'rotate-180')}
      />
    </button>
  );
}

export function AccordionContent({
  itemValue,
  children,
  className,
}: {
  itemValue?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const context = React.useContext(AccordionContext);
  if (!context) throw new Error('AccordionContent must be used within Accordion');

  const isOpen = context.value === itemValue;

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className={cn('p-6 pt-0', className)}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
