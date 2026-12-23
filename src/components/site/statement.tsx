import { Mark, MarkerText } from '@/components/kokonutui/marker-text';
import { cn } from '@/lib/utils';
import { wrap } from './shared';

export default function Statement() {
  return (
    <section className={cn(wrap, 'py-20 sm:py-28')}>
      <MarkerText className="mx-auto max-w-4xl text-center">
        <p className="text-balance font-semibold text-4xl leading-[1.15] tracking-tight sm:text-6xl">
          Where <Mark color="#2563eb">clean code</Mark> becomes products <Mark color="#a5b4fc" type="underline">people remember</Mark>
        </p>
      </MarkerText>
    </section>
  );
}
