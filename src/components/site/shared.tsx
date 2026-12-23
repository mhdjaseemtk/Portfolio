import { motion } from 'motion/react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const wrap = 'mx-auto w-full max-w-6xl px-5 sm:px-8';
export const card = 'rounded-2xl border border-zinc-800 bg-zinc-900';

/** Rises and fades in once, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}
      viewport={{ once: true, margin: '0px 0px -80px' }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
      <h2 className="font-semibold text-4xl tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="max-w-sm text-pretty text-zinc-400">{text}</p>}
    </Reveal>
  );
}

/** Adapted from Kokonut UI's Slide Text Button (MIT). The label rolls up on hover. */
export function SlideTextButton({ text, className, variant = 'default', ...props }: ComponentProps<'a'> & { text: string; variant?: 'default' | 'ghost' }) {
  return (
    <a
      className={cn(
        'group relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl px-6 font-medium text-base tracking-tight transition-[background-color,scale] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 active:scale-[0.97]',
        variant === 'ghost' ? 'border border-white/15 bg-white/5 text-white backdrop-blur-md hover:bg-white/10' : 'bg-white text-black hover:bg-white/90',
        className,
      )}
      {...props}
    >
      <span className="grid justify-items-center transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full motion-reduce:transition-none">
        <span className="col-start-1 row-start-1 transition-opacity duration-200 group-hover:opacity-0">{text}</span>
        <span aria-hidden="true" className="col-start-1 row-start-1 translate-y-full opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {text}
        </span>
      </span>
    </a>
  );
}
