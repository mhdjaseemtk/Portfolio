import { Building2, Gauge, PanelsTopLeft, Server } from 'lucide-react';
import DotField from '@/components/kokonutui/dot-field';
import { AccordionApp } from '@/components/watermelon/split-accordion';
import { content } from '@/content';
import { cn } from '@/lib/utils';
import { card, Reveal, SectionHead, wrap } from './shared';

const ICONS = [PanelsTopLeft, Server, Building2, Gauge];

const items = content.services.map((s, i) => {
  const Icon = ICONS[i % ICONS.length];
  return { id: i + 1, title: s.title, content: s.text, icon: <Icon aria-hidden className="size-5 text-zinc-400" /> };
});

export default function Services() {
  return (
    <section className={cn(wrap, 'py-24 sm:py-28')} id="services">
      <SectionHead text={content.designBlurb} title="Services and design" />
      <div className="grid gap-3 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <AccordionApp defaultOpenId={1} items={items} />
        </Reveal>
        <Reveal className="grid gap-3" delay={0.08}>
          {content.logos.map((logo) => (
            <figure className={cn(card, 'overflow-hidden')} key={logo.title}>
              <DotField className="min-h-72 dark:bg-zinc-900 dark:text-blue-400" spacing={14}>
                <img alt={`${logo.title} logo`} className="pointer-events-none relative size-32 rounded-3xl bg-white p-4" loading="lazy" src={logo.image} />
              </DotField>
              <figcaption className="flex justify-between border-zinc-800 border-t px-5 py-3.5 text-sm">
                <span className="font-medium">{logo.title}</span>
                <span className="text-zinc-400">{logo.text}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
