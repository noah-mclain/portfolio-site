import { useLayoutEffect, useRef, useState } from 'react';
import { hasPost, projects, slug } from '@/data/projects';
import { useTheme } from '@/hooks/useTheme';
import '@/styles/network.css';
import { LayerHead, NodeLink, SiteFoot, rich, span } from './parts';

const LIT = '[data-node], .lnode, [data-branch], [data-reveal]';
const STEP = 70;

type Trace = {
  d: string;
  from?: { x: number; y: number };
  pad?: boolean;
  to?: { x: number; y: number };
  year?: string;
  labelX?: number;
  labelY?: number;
  labelWidth?: number;
};

function elbow(points: { x: number; y: number }[], radius: number) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const before = points[i - 1];
    const corner = points[i];
    const after = points[i + 1];
    const incoming = Math.min(radius, Math.abs(corner.x - before.x) / 2 || Math.abs(corner.y - before.y) / 2);
    const outgoing = Math.min(radius, Math.abs(after.x - corner.x) / 2 || Math.abs(after.y - corner.y) / 2);
    const start = { x: corner.x - Math.sign(corner.x - before.x) * incoming, y: corner.y - Math.sign(corner.y - before.y) * incoming };
    const end = { x: corner.x + Math.sign(after.x - corner.x) * outgoing, y: corner.y + Math.sign(after.y - corner.y) * outgoing };
    d += ` L ${start.x} ${start.y} Q ${corner.x} ${corner.y} ${end.x} ${end.y}`;
  }
  const last = points[points.length - 1];
  return `${d} L ${last.x} ${last.y}`;
}

function yearOf(value?: string) {
  return value?.match(/\d{4}/)?.[0] ?? '';
}

/** Full project archive on a single alternating network line. */
export function Archive() {
  useTheme();
  const board = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [traces, setTraces] = useState<Trace[]>([]);
  const [traceSize, setTraceSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const listElement = list.current;
    if (!listElement) return;
    let live = true;
    const redraw = () => {
      if (!live) return;
      const listRect = listElement.getBoundingClientRect();
      const cards = [...listElement.querySelectorAll<HTMLElement>('.zig-item')];
      const narrow = listRect.width < 544;
      const rects = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return { left: rect.left - listRect.left, right: rect.right - listRect.left, top: rect.top - listRect.top, bottom: rect.bottom - listRect.top };
      });
      const next: Trace[] = [];
      if (narrow && rects.length) {
        const x = 16;
        for (let i = 0; i < rects.length; i += 1) {
          const card = rects[i];
          const y = card.top + 12;
          next.push({ d: `M ${x} ${y} H ${card.left - 6}` });
        }
        next.unshift({ d: `M ${x} ${rects[0].top + 12} V ${rects[rects.length - 1].top + 12}`, from: { x, y: rects[0].top + 12 } });
      } else {
        const ports = rects.map((rect, i) => ({ x: i % 2 ? rect.left - 18 : rect.right + 18, y: rect.top + 12 }));
        cards.forEach((_, i) => {
          const rect = rects[i];
          const port = ports[i];
          const edgeX = i % 2 ? rect.left - 6 : rect.right + 6;
          next.push({ d: `M ${edgeX} ${port.y} H ${port.x}`, from: port, pad: true });
          if (i >= cards.length - 1) return;
          const following = ports[i + 1];
          const mid = (rect.bottom + rects[i + 1].top) / 2;
          const year = yearOf(projects[i + 1]?.period);
          const previousYear = yearOf(projects[i]?.period);
          const label = year && year !== previousYear ? year : undefined;
          const labelWidth = label ? 30 : undefined;
          next.push({
            d: elbow([port, { x: port.x, y: mid }, { x: following.x, y: mid }, following], 14),
            from: port,
            to: following,
            year: label,
            labelX: (port.x + following.x) / 2,
            labelY: mid - 8,
            labelWidth,
          });
        });
      }
      setTraceSize({ width: listRect.width, height: listElement.scrollHeight });
      setTraces(next);
    };
    redraw();
    const observer = new ResizeObserver(redraw);
    observer.observe(listElement);
    const images = [...listElement.querySelectorAll('img')];
    const onLoad = () => redraw();
    images.forEach((image) => image.addEventListener('load', onLoad));
    void Promise.all(images.map((image) => image.decode().catch(() => undefined))).then(redraw);

    const blocks = [...board.current!.querySelectorAll<HTMLElement>('[data-block], .zig-item')];
    const timers: number[] = [];
    const draw = (block: HTMLElement) => {
      block.setAttribute('data-lit', '');
      [...block.querySelectorAll(LIT)].forEach((el, k) => {
        timers.push(window.setTimeout(() => el.setAttribute('data-lit', ''), 120 + k * STEP));
      });
    };
    let io: IntersectionObserver | undefined;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const block of blocks) {
        block.setAttribute('data-lit', '');
        block.querySelectorAll(LIT).forEach((el) => el.setAttribute('data-lit', ''));
      }
    } else {
      io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io?.unobserve(entry.target);
          draw(entry.target as HTMLElement);
        }
      }, { rootMargin: '0px 0px -12% 0px' });
      blocks.forEach((block) => io?.observe(block));
    }
    return () => {
      live = false;
      observer.disconnect();
      images.forEach((image) => image.removeEventListener('load', onLoad));
      io?.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="board archive" ref={board}>
      <a className="brand" href="#home">nada<span>.</span></a>
      <section className="layer" id="all-projects">
        <div data-block="">
          <LayerHead node="Σ" eyebrow="Archive" title="All projects" className="tight" />
          <div className="back" data-reveal=""><NodeLink href="#projects">Back home</NodeLink></div>
        </div>
        <div className="zig-wrap">
          <svg className={`zig-trace${traceSize.width ? ' measured' : ''}`} aria-hidden="true" width={traceSize.width} height={traceSize.height} viewBox={`0 0 ${traceSize.width} ${traceSize.height}`}>
            {traces.map((trace, i) => <g key={i}>
              <path d={trace.d} />
              {trace.pad && trace.from && <circle cx={trace.from.x} cy={trace.from.y} r="5" />}
              {trace.year && trace.labelX !== undefined && trace.labelY !== undefined && trace.labelWidth !== undefined && <>
                <rect x={trace.labelX - trace.labelWidth / 2} y={trace.labelY - 9} width={trace.labelWidth} height="16" rx="3" />
                <text x={trace.labelX} y={trace.labelY + 3} textAnchor="middle">{trace.year}</text>
              </>}
            </g>)}
          </svg>
        <ol className="zig-list" ref={list}>
          {projects.map((p, i) => (
            <li className="zig-item" key={p.name} data-side={i % 2 ? 'right' : 'left'}>
              <figure className={`zig-shot${p.image ? '' : ' no-image'}`}>
                {p.image ? <img src={p.image} alt={`${p.name} preview`} loading="lazy" /> : <><span>{p.name.split(/\s+/).map((part) => part[0]).join('')}</span><small>no interface · ran in a camera window</small></>}
              </figure>
              <div className="zig-copy">
                <h3>{hasPost(p) ? <a href={`#/projects/${slug(p.name)}`}>{p.name}</a> : p.name}</h3>
                <p className="dates">{span(p.period)}</p>
                {p.status && <span className={`zig-status ${p.status === 'ongoing' ? 'ongoing' : p.status === 'on-hold' ? 'hold' : ''}`}>{p.status.replace('-', ' ')}</span>}
                <ul className="lines">{p.keyPoints.map((point) => <li key={point}>{rich(point)}</li>)}</ul>
                <div className="zig-links">
                  {hasPost(p) && <NodeLink href={`#/projects/${slug(p.name)}`}>write-up</NodeLink>}
                  {p.repo && <NodeLink href={p.repo} target="_blank" rel="noopener">github</NodeLink>}
                  {p.site && <NodeLink href={p.site} target="_blank" rel="noopener">site</NodeLink>}
                </div>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </section>
      <div data-block=""><SiteFoot /></div>
    </div>
  );
}
