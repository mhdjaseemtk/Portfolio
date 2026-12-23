import { Check, Copy } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FaDribbble, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { Dock } from '@/components/watermelon/dock';
import { content } from '@/content';
import { cn } from '@/lib/utils';
import { wrap } from './shared';

const ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, Instagram: FaInstagram, Dribbble: FaDribbble, X: FaXTwitter };
const socials = content.socials.map((s, i) => ({ id: i, label: s.label, href: s.url, Icon: ICONS[s.label as keyof typeof ICONS] }));

/** The 3D helmet portrait. Three.js loads only when this card gets close. */
function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let scene: { setActive: (on: boolean) => void; play: () => void } | null = null;
    let loading = false;
    let near = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        scene?.setActive(near);
        if (!near || loading) return;
        loading = true;
        import('@/portrait.js')
          .then(({ createPortrait }) => {
            scene = createPortrait(canvas, content.portrait, { reduced: matchMedia('(prefers-reduced-motion: reduce)').matches });
            scene.setActive(near);
            scene.play();
          })
          .catch((err) => console.warn('portrait unavailable', err));
      },
      { rootMargin: '100px' },
    );
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      scene?.setActive(false);
    };
  }, []);
  return <canvas aria-hidden className="absolute inset-0 size-full" ref={ref} />;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(id);
  }, [copied]);
  return (
    <button
      className="flex h-11 items-center gap-2.5 rounded-xl border border-zinc-300 bg-white/80 px-4 font-medium text-sm text-zinc-900 backdrop-blur transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-zinc-900 focus-visible:outline-offset-2"
      onClick={() => navigator.clipboard.writeText(content.email).then(() => setCopied(true), () => {})}
      type="button"
    >
      <span className="relative size-4">
        <AnimatePresence initial={false}>
          <motion.span
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            className="absolute inset-0"
            exit={{ opacity: 0, scale: 0.5, filter: 'blur(4px)' }}
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(4px)' }}
            key={copied ? 'done' : 'copy'}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
          >
            {copied ? <Check aria-hidden className="size-4 text-emerald-600" /> : <Copy aria-hidden className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span aria-live="polite">{copied ? 'Email copied' : content.email}</span>
    </button>
  );
}

export default function Contact() {
  return (
    <section className="px-3 pt-12 sm:px-5" id="contact">
      <div className="relative isolate mx-auto min-h-[46rem] max-w-7xl overflow-hidden rounded-3xl bg-[#f4f7f8] text-zinc-950 md:min-h-[40rem]">
        <Portrait />
        <div className="pointer-events-none relative flex min-h-[inherit] flex-col justify-between gap-6 p-6 sm:p-10 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
          <div>
            <h2 className="font-semibold text-4xl leading-[1.02] tracking-tighter sm:text-6xl">
              {content.contactTitle[0]}
              <br />
              {content.contactTitle[1]}
            </h2>
            <p className="mt-4 max-w-60 text-pretty text-zinc-600">{content.contactText}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              className="inline-flex h-11 items-center rounded-xl bg-zinc-950 px-6 font-medium text-white transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-zinc-900 focus-visible:outline-offset-2"
              href={`mailto:${content.email}?subject=${encodeURIComponent('New project')}`}
            >
              Start a project
            </a>
            <CopyEmail />
          </div>
        </div>
      </div>
      <footer className={cn(wrap, 'flex flex-col items-center justify-between gap-6 py-10 sm:flex-row')}>
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} {content.fullName}, {content.role}
        </p>
        <Dock items={socials} />
      </footer>
    </section>
  );
}
