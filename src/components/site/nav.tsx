import { useEffect, useState } from 'react';
import MorphicNavbar from '@/components/kokonutui/morphic-navbar';

const ITEMS = {
  '#home': { name: 'Home' },
  '#work': { name: 'Work' },
  '#about': { name: 'About' },
  '#services': { name: 'Services' },
  '#contact': { name: 'Contact' },
};

/** The section crossing the middle of the screen, as a hash. */
function useCurrentSection() {
  const [current, setCurrent] = useState('#home');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const hash of Object.keys(ITEMS)) {
      const el = document.querySelector(hash);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

export default function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 drop-shadow-[0_2px_10px_rgb(0_0_0/0.35)] [&_nav>div]:pointer-events-auto">
      <MorphicNavbar className="max-sm:px-1 max-sm:[&_a]:px-3" compact current={useCurrentSection()} items={ITEMS} />
    </header>
  );
}
