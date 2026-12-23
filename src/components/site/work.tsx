import type { ReactNode } from 'react';
import CardStack from '@/components/kokonutui/card-stack';
import { content } from '@/content';
import { cn } from '@/lib/utils';
import { card, Reveal, SectionHead, wrap } from './shared';
import { CrmArt, ErpArt, ShopArt } from './work-art';

function MainWork({ title, text, children, className }: { title: string; text: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={cn(card, 'flex flex-col justify-between gap-8 p-5 sm:p-6', className)}>
      <div>
        <h3 className="font-medium text-xl tracking-tight">{title}</h3>
        <p className="mt-1.5 max-w-sm text-pretty text-zinc-400">{text}</p>
      </div>
      {children}
    </Reveal>
  );
}

const deck = content.projects.map((p) => ({
  id: p.title,
  title: p.title,
  subtitle: p.subtitle,
  description: p.text,
  specs: p.specs,
  href: p.url,
  art: <img alt="" className="size-full object-cover object-top" draggable={false} loading="lazy" src={p.image} />,
}));

export default function Work() {
  const { erp, crm, shop } = content.mainWorks;
  return (
    <section className={cn(wrap, 'py-24 sm:py-28')} id="work">
      <SectionHead text={content.workBlurb} title="Featured work" />
      <div className="grid gap-3 lg:grid-cols-2">
        <MainWork {...erp} className="lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.9fr]"><ErpArt /></MainWork>
        <MainWork {...crm}><CrmArt /></MainWork>
        <MainWork {...shop}><ShopArt /></MainWork>
      </div>

      <div className="mt-20 grid items-center gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h3 className="font-semibold text-3xl tracking-tight">More projects</h3>
          <p className="mt-3 max-w-xs text-pretty text-zinc-400">Drag a card away to see the next one, or tap it for details and a link.</p>
        </Reveal>
        <CardStack
          accent="#2563eb"
          actionLabel="Open project"
          cards={deck}
        />
      </div>
    </section>
  );
}
