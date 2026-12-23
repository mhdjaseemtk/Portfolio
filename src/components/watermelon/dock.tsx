'use client';

import React, { useState, type FC } from 'react';
import { motion, type Transition } from 'motion/react';

import { cn } from '@/lib/utils';

export interface DockItem {
  id: number;
  Icon: React.ElementType;
  label: string;
  href: string;
}

interface DockProps {
  items: DockItem[];
}

const dockSpring: Transition = {
  stiffness: 300,
  damping: 22,
  mass: 0.7,
};

export const Dock: FC<DockProps> = ({ items }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [animateSelected, setAnimateSelected] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setSelected(id);
    setAnimateSelected(id);
    setTimeout(() => {
      setAnimateSelected(null);
    }, 200);
  };

  return (
    <div className="inline-flex">
      <motion.div
        layout
        transition={dockSpring}
        className="relative flex items-end gap-3.5 rounded-3xl border-[1.5px] border-[#E5E5E9] bg-white px-3 py-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >
        {items.map((item) => (
          <motion.a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className="relative rounded-md outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            onClick={() => handleClick(item.id)}
            style={{
              transformOrigin: 'bottom',
            }}
            initial={{
              scale: 1,
            }}
            whileHover={{
              y: -4,
            }}
            animate={{
              scale: animateSelected === item.id ? 1.3 : 1,
              y: animateSelected === item.id ? -6 : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 550,
              damping: 15,
              mass: 1.1,
            }}
          >
            <motion.div className="cursor-pointer rounded-md bg-[#F4F4FB] p-2.5 dark:bg-zinc-800">
              <item.Icon
                className={cn(
                  'size-5 text-zinc-500 transition-all duration-200 dark:text-zinc-300',
                  selected === item.id && 'text-zinc-700',
                )}
              />
            </motion.div>

            <motion.div
              className={cn(
                'absolute mt-px flex w-full items-center justify-center opacity-0 transition-opacity duration-400 will-change-transform',
                selected === item.id && 'opacity-100',
              )}
            >
              <div
                className="rounded-full bg-zinc-200 dark:bg-zinc-700"
                style={{
                  width: 4,
                  height: 4,
                }}
              />
            </motion.div>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
};
