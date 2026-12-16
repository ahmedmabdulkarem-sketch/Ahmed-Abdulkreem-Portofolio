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
    <div className={cn('md-surface', className)}>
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
      type="button" aria-expanded={isOpen}
      onClick={() => context.onValueChange(isOpen ? null : (itemValue as string))}
      className={cn(
        'flex w-full items-center justify-between p-6 font-medium rounded-[1.75rem] transition-colors hover:bg-[var(--surface-high)] cursor-pointer',
        className
      )}
    >
      <div className="flex-1 text-start">{children}</div>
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          className="overflow-hidden"
        >
          <div className={cn('p-6 pt-0', className)}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
