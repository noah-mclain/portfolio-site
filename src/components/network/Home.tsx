import { useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { startNetwork, type Network } from '@/lib/network';
import type { SkillTag } from '@/types';
import '@/styles/network.css';
import { About } from './About';
import { Contact } from './Contact';
import { Experience } from './Experience';
import { Hero } from './Hero';
import { MemoryHub } from './MemoryHub';
import { Projects } from './Projects';
import { Skills } from './Skills';

/** The home page, drawn as a network: React renders the board and the engine wires the traces through it. */
export function Home() {
  const board = useRef<HTMLDivElement>(null);
  const net = useRef<Network | null>(null);
  const [cat, setCat] = useState<SkillTag | null>(null);

  useLayoutEffect(() => {
    // flushSync: the engine measures the new layout right after a filter change commits
    const n = startNetwork(board.current!, (c) => flushSync(() => setCat(c)));
    net.current = n;
    return () => { n.destroy(); net.current = null; };
  }, []);

  return (
    <div className="board" id="board" ref={board}>
      <svg id="trace" aria-hidden="true"><g /></svg>
      <a className="brand" href="#home" data-jump="">nada<span>.</span></a>
      <Hero />
      <About />
      <Skills cat={cat} onFilter={(c) => net.current?.setFilter(c, 'skills')} />
      <Experience />
      <Projects cat={cat} onClear={() => cat && net.current?.setFilter(cat, 'projects')} />
      <Contact />
      <MemoryHub />
    </div>
  );
}
