import { motion } from 'motion/react';
import AttractButton from '@/components/kokonutui/attract-button';
import DynamicText from '@/components/kokonutui/dynamic-text';
import { content } from '@/content';
import { cn } from '@/lib/utils';
import { SlideTextButton, wrap } from './shared';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] as const },
});

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden" id="home">
      <motion.img
        alt=""
        animate={{ opacity: 1, scale: 1 }}
        className="absolute inset-0 -z-10 size-full object-cover object-[68%_28%] md:object-right"
        initial={{ opacity: 0, scale: 1.06 }}
        src={content.heroPhoto}
        transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent md:via-transparent" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-zinc-950/80 via-zinc-950/30 to-transparent md:block" />

      <div className={cn(wrap, 'flex flex-1 flex-col justify-end pt-28 pb-16 md:justify-center md:pb-24')}>
        <motion.p {...rise(0.1)} className="mb-6 flex items-center gap-2.5 text-sm text-zinc-300">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          {content.heroStatus}
        </motion.p>
        <motion.h1 {...rise(0.18)} className="max-w-2xl text-balance font-semibold text-5xl leading-[1.02] tracking-tighter sm:text-7xl">
          {content.heroTitle[0]} <span className="font-normal font-serif text-[1.08em] text-indigo-200 italic tracking-tight">{content.heroTitle[1]}</span>
        </motion.h1>
        <motion.p {...rise(0.26)} className="mt-6 text-xl text-zinc-100 tracking-tight sm:text-2xl">
          I build <DynamicText className="font-medium text-blue-300" interval={2200} words={content.heroBuild} />
        </motion.p>
        <motion.p {...rise(0.32)} className="mt-3 max-w-md text-pretty text-zinc-400 leading-relaxed">
          {content.heroText}
        </motion.p>
        <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
          <SlideTextButton className="z-10" href="#work" text="See my work" />
          <AttractButton
            radius={40}
            className="h-11 rounded-xl border border-white/15 px-6 text-base tracking-tight dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800 dark:active:bg-zinc-700"
            onClick={() => document.getElementById('contact')?.scrollIntoView()}
          >
            Let's talk
          </AttractButton>
        </motion.div>
      </div>
    </section>
  );
}
