import { Boxes, Landmark, type LucideIcon, ShoppingCart, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { FluidTabs } from '@/components/watermelon/fluid-tabs';
import { cn } from '@/lib/utils';

// Small drawn interfaces that stand in for screenshots of the ERP, CRM and
// e-commerce projects. They show structure only, never made-up figures.

const Bar = ({ className }: { className?: string }) => <span className={cn('block h-1.5 rounded-full bg-zinc-700', className)} />;

const MODULES: { name: string; icon: LucideIcon }[] = [
  { name: 'Inventory', icon: Boxes },
  { name: 'Purchasing', icon: ShoppingCart },
  { name: 'Finance', icon: Landmark },
  { name: 'HR', icon: Users },
];

export function ErpArt() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-3 sm:grid-cols-[11rem_1fr]">
      <div className="grid grid-cols-2 gap-1 sm:grid-cols-1">
        {MODULES.map(({ name, icon: Icon }, i) => (
          <button
            aria-pressed={active === i}
            className="relative flex h-10 items-center gap-2.5 rounded-xl px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            key={name}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            type="button"
          >
            {active === i && <motion.span className="absolute inset-0 rounded-xl bg-zinc-800" layoutId="erp-pill" transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }} />}
            <Icon aria-hidden className={cn('relative size-4 transition-colors', active === i ? 'text-blue-400' : 'text-zinc-500')} />
            <span className={cn('relative transition-colors', active === i ? 'text-zinc-100' : 'text-zinc-400')}>{name}</span>
          </button>
        ))}
      </div>
      <div aria-hidden className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
        <div className="mb-5 flex items-center justify-between">
          <span className="font-medium text-sm">{MODULES[active].name}</span>
          <span className="h-6 w-14 rounded-lg bg-blue-500" />
        </div>
        <div className="flex h-24 items-end gap-2">
          {Array.from({ length: 12 }, (_, i) => (
            <motion.span
              animate={{ height: `${28 + ((i * 37 + active * 53 + i * active * 11) % 70)}%` }}
              className={cn('flex-1 rounded-md', i % 4 === active ? 'bg-blue-500' : 'bg-zinc-800')}
              initial={false}
              key={i}
              transition={{ type: 'spring', stiffness: 260, damping: 24, delay: i * 0.015 }}
            />
          ))}
        </div>
        <div className="mt-5 grid gap-3">
          {[70, 52, 61].map((w) => (
            <div className="flex items-center gap-3" key={w}>
              <span className="size-5 rounded-md bg-zinc-800" />
              <span className="flex-1"><Bar className={w > 65 ? 'w-3/4' : w > 55 ? 'w-3/5' : 'w-1/2'} /></span>
              <Bar className="w-10 bg-zinc-800" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const STAGES = ['Lead', 'Contacted', 'Customer'];
const SEED = [0, 0, 1, 2];

export function CrmArt() {
  const [stages, setStages] = useState(SEED);
  const advance = (i: number) => setStages((s) => s.map((v, k) => (k === i ? (v + 1) % 3 : v)));

  // One card moves along on its own, until someone prefers less motion.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let n = 0;
    const id = setInterval(() => !document.hidden && advance(n++ % SEED.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-2">
      {STAGES.map((stage, s) => (
        <div className="flex h-60 flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950 p-2" key={stage}>
          <span className="px-1 pt-1 text-xs text-zinc-400">{stage}</span>
          {stages.map(
            (v, i) =>
              v === s && (
                <motion.button
                  aria-label={`Move card ${i + 1} on from ${stage}`}
                  className="block w-full rounded-lg border border-zinc-700/70 bg-zinc-800 p-2.5 outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  key={i}
                  layoutId={`crm-${i}`}
                  onClick={() => advance(i)}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  type="button"
                >
                  <span className="flex items-center gap-2">
                    <span className={cn('size-4 shrink-0 rounded-full', ['bg-emerald-400', 'bg-amber-300', 'bg-blue-400', 'bg-rose-400'][i])} />
                    <Bar className="w-full bg-zinc-600" />
                  </span>
                </motion.button>
              ),
          )}
        </div>
      ))}
    </div>
  );
}

const SHOP_TABS = [
  { id: 'b2c', label: 'B2C' },
  { id: 'b2b', label: 'B2B' },
  { id: 'admin', label: 'Admin' },
];
const TILES = ['from-orange-300 to-rose-400', 'from-sky-300 to-blue-500', 'from-emerald-300 to-teal-500', 'from-amber-200 to-orange-400'];

export function ShopArt() {
  const [tab, setTab] = useState('b2c');
  return (
    <div>
      <div className="mb-3 inline-block"><FluidTabs onChange={setTab} tabs={SHOP_TABS} /></div>
      <div aria-hidden className="relative h-46 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-3">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
            exit={{ opacity: 0, y: -8 }}
            initial={{ opacity: 0, y: 8 }}
            key={tab}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            {tab === 'b2c' ? (
              <div className="grid h-full grid-cols-4 gap-2">
                {TILES.map((t) => (
                  <div className="flex flex-col gap-2" key={t}>
                    <span className={cn('flex-1 rounded-lg bg-gradient-to-br', t)} />
                    <Bar className="w-3/4" />
                    <Bar className="w-1/3 bg-zinc-600" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid h-full content-between">
                {TILES.map((t, i) => (
                  <div className="flex items-center gap-3 rounded-lg bg-zinc-900 px-2.5 py-2" key={t}>
                    <span className={cn('size-5 rounded-md bg-gradient-to-br', t)} />
                    <span className="flex-1"><Bar className={i % 2 ? 'w-1/3' : 'w-1/2'} /></span>
                    {tab === 'b2b' ? (
                      <span className="flex h-5 w-16 items-center justify-between rounded-md bg-zinc-800 px-1.5 text-xs text-zinc-400"><span>−</span><span>+</span></span>
                    ) : (
                      <span className={cn('flex h-4 w-7 items-center rounded-full p-0.5', i === 2 ? 'bg-zinc-700' : 'justify-end bg-blue-500')}><span className="size-3 rounded-full bg-white" /></span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
