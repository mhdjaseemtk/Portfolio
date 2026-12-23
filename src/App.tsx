import { MotionConfig } from 'motion/react';
import About from '@/components/site/about';
import Contact from '@/components/site/contact';
import Hero from '@/components/site/hero';
import Nav from '@/components/site/nav';
import Services from '@/components/site/services';
import Statement from '@/components/site/statement';
import Work from '@/components/site/work';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Statement />
        <Services />
        <Contact />
      </main>
    </MotionConfig>
  );
}
