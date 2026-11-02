import { useLayoutEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import { useTheme } from '@/hooks/useTheme';
import '@/styles/network.css';
import { LayerHead, NodeLink, SiteFoot } from './parts';
import { Row } from './Projects';

/** Blocks draw in one at a time: the title, each project row, the footer. This is what lights up inside one, in order. */
const LIT = '[data-node], .lnode, .sd, .lg, [data-branch], [data-reveal]';
const STEP = 70; // ms between pieces of one block

/**
 * The full project archive (#/projects): the home page's project rows on a static network.
 * No trace engine here. Each block (the title, a row, the footer) draws itself in once when it
 * first comes on screen, then stays.
 */
export function Archive() {
  useTheme(); // apply the saved theme; it's switched from the home page's @
  const board = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const blocks = [...board.current!.querySelectorAll<HTMLElement>('[data-block], .rows > .row')];
    const timers: number[] = [];
    const draw = (block: HTMLElement) => {
      block.setAttribute('data-lit', '');
      [...block.querySelectorAll(LIT)].forEach((el, k) => {
        timers.push(window.setTimeout(() => el.setAttribute('data-lit', ''), 120 + k * STEP));
      });
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const b of blocks) { b.setAttribute('data-lit', ''); b.querySelectorAll(LIT).forEach((el) => el.setAttribute('data-lit', '')); }
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        draw(e.target as HTMLElement);
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    blocks.forEach((b) => io.observe(b));
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);

  return (
    <div className="board archive" ref={board}>
      <a className="brand" href="#home">nada<span>.</span></a>
      <section className="layer" id="all-projects">
        <div data-block="">
          <LayerHead node="Σ" eyebrow="Archive" title="All projects" className="tight" />
          <div className="back" data-reveal=""><NodeLink href="#projects">Back home</NodeLink></div>
        </div>
        <ol className="rows">
          {projects.map((p, i) => <Row key={p.name} p={p} i={i} cat={null} />)}
        </ol>
      </section>
      <div data-block=""><SiteFoot /></div>
    </div>
  );
}
