import { Award, Clock, Download, FileText, FolderCheck, Layers, TrendingUp, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import WidgetGrid, { type WidgetGridItem } from '@/components/kokonutui/bento-grid';
import { content } from '@/content';
import { cn } from '@/lib/utils';
import { Reveal, SectionHead, wrap } from './shared';

const ICON = 'size-3.5';

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="flex h-full flex-col justify-end">
    <span className="font-semibold text-5xl tracking-tighter">{value}</span>
    <span className="mt-1 text-sm text-zinc-400">{label}</span>
  </div>
);

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: content.timezone, hour: '2-digit', minute: '2-digit' }).format(now);
  return (
    <div className="flex h-full flex-col justify-end">
      <span className="font-semibold text-5xl tabular-nums tracking-tighter">{time}</span>
      <span className="mt-1 text-sm text-zinc-400">{content.location}</span>
    </div>
  );
}

const [years, projects, clients, revenue] = content.stats;

const ITEMS: WidgetGridItem[] = [
  { id: 'years', title: 'Experience', icon: <Award className={ICON} />, render: () => <Stat {...years} /> },
  { id: 'projects', title: 'Projects', icon: <FolderCheck className={ICON} />, render: () => <Stat {...projects} /> },
  { id: 'time', title: 'My local time', icon: <Clock className={ICON} />, render: () => <LocalTime /> },
  {
    id: 'stack',
    title: 'Stack',
    icon: <Layers className={ICON} />,
    defaultSpan: 4,
    render: () => (
      <ul className="flex h-full flex-wrap content-end gap-1.5">
        {content.stack.map((s) => (
          <li className="rounded-lg bg-zinc-800 px-2.5 py-1 text-sm text-zinc-200 max-sm:text-xs" key={s}>{s}</li>
        ))}
      </ul>
    ),
  },
  { id: 'clients', title: 'Clients', icon: <Users className={ICON} />, render: () => <Stat {...clients} /> },
  { id: 'revenue', title: 'Growth', icon: <TrendingUp className={ICON} />, defaultSpan: 3, render: () => <Stat {...revenue} /> },
  {
    id: 'resume',
    title: 'Résumé',
    icon: <FileText className={ICON} />,
    defaultSpan: 3,
    render: () => (
      <div className="flex h-full items-end">
        <a
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 font-medium text-black text-sm transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
          data-no-press
          download
          href={content.resume}
        >
          <Download aria-hidden className="size-4" />
          Download PDF
        </a>
      </div>
    ),
  },
];

export default function About() {
  return (
    <section className={cn(wrap, 'py-24 sm:py-28')} id="about">
      <SectionHead text={content.intro} title="About me" />
      <Reveal>
        <WidgetGrid className="max-w-none" items={ITEMS} />
      </Reveal>
    </section>
  );
}
