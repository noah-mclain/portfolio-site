/**
 * The home page's network: traces routed through the rendered page and drawn as you scroll.
 *
 * React renders the page; this module reads its layout and owns everything that moves:
 * - the traces (an SVG in page coordinates), lit nodes (`data-lit`) and the scroll-driven tip,
 * - the memory line and the @ riding it, which is also the page's nav (the "hub"),
 * - the skill filter's retract-and-redraw animation.
 *
 * Elements it touches are found by id or data attribute. It only sets classes and attributes
 * React never renders (`data-lit`, `aria-current`, `open`, `parked`...), so the two never fight.
 */
import { picksFor } from '@/lib/picks';
import type { SkillTag } from '@/types';

type Pt = [number, number];
interface Box { l: number; r: number; t: number; b: number; x: number; y: number }
interface TraceOpts {
  branch?: boolean;
  /** The memory line: drawn only down to the @, which rides mid-screen as its writing head. */
  head?: boolean;
  w?: number;
  start?: 'pad' | 'dot';
  end?: 'pad';
  label?: string;
  /** A ⊕ write gate on the memory line, and the section it jumps to. */
  plus?: Pt;
  sec?: string;
}
interface Trace extends TraceOpts {
  pts: Pt[];
  costs: number[];
  lens: number[];
  y0: number;
  total: number;
  drawn: number;
  path?: SVGPathElement;
  startEl?: SVGElement;
  endEl?: SVGElement;
  labelEl?: SVGElement;
  gateEl?: SVGElement;
}
interface Gate { y: number; name: string; done: number }
interface Replay { el: HTMLElement; dir: 1 | -1; ms: number; t0: number | null; then?: () => void; top: number; bottom: number; cap: number }

export interface Network {
  /** Filter Skills and Projects to a category, or clear it if it's already on. */
  setFilter(cat: SkillTag, from: 'skills' | 'projects'): void;
  destroy(): void;
}

const NS = 'http://www.w3.org/2000/svg';
const J = 16; // every 45° jog
const SIDEWAYS = 0.35; // sideways runs draw this much faster than the scroll line moves
const REACH_PAST = 400; // during a replay, lines that start inside its region can run this far below it

const box = (el: Element): Box => {
  const r = el.getBoundingClientRect();
  return { l: r.left + scrollX, r: r.right + scrollX, t: r.top + scrollY, b: r.bottom + scrollY, x: (r.left + r.right) / 2 + scrollX, y: (r.top + r.bottom) / 2 + scrollY };
};
/** The centre of a text element's visible ink (e.g. the round of a "."), not of its line box. */
const inkCenter = (el: Element): Pt => {
  const r = el.getBoundingClientRect();
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.font = getComputedStyle(el).font;
  const m = ctx.measureText(el.textContent ?? '');
  // An inline box's top sits one font ascent above the baseline
  const base = r.top + scrollY + m.fontBoundingBoxAscent;
  return [r.left + scrollX + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
    base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2];
};
const rects = (el: Element) => {
  const rg = document.createRange();
  rg.selectNodeContents(el);
  return [...rg.getClientRects()];
};

/** The first (or last) rendered line of an element's text, spanning every inline piece on that line. */
function textBox(el: Element, last = false): Box {
  const rs = rects(el).filter((r) => r.width > 0);
  if (!rs.length) return box(el);
  const ref = last ? rs[rs.length - 1] : rs[0];
  const mid = (ref.top + ref.bottom) / 2;
  const line = rs.filter((r) => Math.abs((r.top + r.bottom) / 2 - mid) < ref.height / 2);
  const l = Math.min(...line.map((r) => r.left)), r = Math.max(...line.map((r) => r.right));
  const t = Math.min(...line.map((r) => r.top)), b = Math.max(...line.map((r) => r.bottom));
  return { l: l + scrollX, r: r + scrollX, t: t + scrollY, b: b + scrollY, x: (l + r) / 2 + scrollX, y: (t + b) / 2 + scrollY };
}

/**
 * Start the network on a rendered board. `commit` applies a filter change to React state
 * synchronously (flushSync), so the new layout can be measured right after it returns.
 */
export function startNetwork(board: HTMLElement, commit: (cat: SkillTag | null) => void): Network {
  const $ = <T extends Element = HTMLElement>(sel: string) => board.querySelector<T>(sel)!;
  const svg = $<SVGSVGElement>('#trace');
  const g = $<SVGGElement>('#trace > g');
  const memtrack = $('#memtrack');
  const memEl = $('#mem');
  const readout = $('#readout');
  const atBtn = $('#mem-at');
  const secsEl = $('#mem-secs');
  const fanEl = $('#skill-fan');
  const listEl = $('#projects-list');
  const liveEl = $('#live');
  const navLinks = [...board.querySelectorAll<HTMLAnchorElement>('[data-sec]')];
  const projLink = navLinks.find((a) => a.dataset.sec === 'projects')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 760px)');
  const smooth = (): ScrollBehavior => (reduced ? 'auto' : 'smooth');

  let traces: Trace[] = [], lights: { el: Element; at: number }[] = [], gates: Gate[] = [];
  let mem: { top: number; end: number; x: number } | null = null;
  let tip = 0, raf = 0, current = '', activeCat: SkillTag | null = null, switching = false, alive = true;
  let replays: Replay[] = [];

  /** A polyline drawn by "cost": straight down costs 1 per px, sideways costs SIDEWAYS per px. */
  function trace(pts: Pt[], opts: TraceOpts = {}): Trace {
    const costs = [0], lens = [0];
    for (let k = 1; k < pts.length; k++) {
      const dx = Math.abs(pts[k][0] - pts[k - 1][0]), dy = Math.abs(pts[k][1] - pts[k - 1][1]);
      costs.push(costs[k - 1] + dy + SIDEWAYS * dx);
      lens.push(Math.hypot(dx, dy));
    }
    const t: Trace = { pts, costs, lens, y0: pts[0][1], total: costs[costs.length - 1], drawn: -1, ...opts };
    traces.push(t);
    return t;
  }

  /**
   * Weights: one edge from a node to each of its sub-nodes (a dot or a logo). A short trunk runs
   * beside the node and each sub-node branches off it at 45°, like the rest of the circuit.
   * A sub-node with its own list (an award's details) fans out again from itself.
   */
  function fanOut(ax: number, ay: number, list: Element | null, defaultW: number) {
    // A folded list (closed <details>) has no layout, so it gets no traces until it opens
    if (!list || list.closest('details:not([open])')) return;
    for (const li of list.querySelectorAll<HTMLElement>(':scope > li')) {
      const sd = li.querySelector<HTMLElement>(':scope > .sd, :scope > .lg');
      if (!sd) continue;
      const s = box(sd), side = s.x > ax ? 1 : -1, r = sd.offsetWidth / 2;
      const end: Pt = [s.x - side * (r + 1), s.y];
      const t = trace([[ax, ay], [ax + side * J, ay + J], [ax + side * J, s.y - 6], [ax + side * (J + 6), s.y], end],
        { branch: true, w: parseFloat(li.dataset.w ?? '') || defaultW });
      const at = t.y0 + t.total;
      for (const n of li.querySelectorAll(':scope > .lg, :scope > .sd, :scope > .vn')) lights.push({ el: n, at });
      const nested = li.querySelector(':scope > div > .wts');
      if (nested) fanOut(s.x, s.y, nested, defaultW);
    }
  }

  /**
   * The portrait keeps its 4:5 shape and runs from the top of the hero text down to where the
   * trace turns toward About. It hangs below the hero (negative margin) so it doesn't push About down.
   */
  function sizePortrait() {
    const p = $('#portrait');
    p.style.height = p.style.width = p.style.marginBottom = '';
    if (phone.matches) return;
    const copyH = $('#hero-copy').offsetHeight;
    p.style.height = `${copyH}px`;
    p.style.width = `${Math.round(copyH * 0.8)}px`;
    const colW = parseFloat(getComputedStyle($('.hero')).gridTemplateColumns.split(' ')[1]);
    const top = p.getBoundingClientRect().top;
    const elbow = $('#about .lnode').getBoundingClientRect().top - 2 * J - 28;
    let H = Math.max(copyH, elbow - top), W = H * 0.8;
    if (W > colW) { W = colW; H = W / 0.8; }
    p.style.height = `${Math.round(H)}px`;
    p.style.width = `${Math.round(W)}px`;
    p.style.marginBottom = `${Math.round(copyH - H)}px`;
  }

  function route() {
    traces = []; lights = []; gates = []; mem = null;
    const b = box(board), cs = getComputedStyle(board);
    const cl = b.l + parseFloat(cs.paddingLeft), cr = b.r - parseFloat(cs.paddingRight);
    const narrow = phone.matches;
    const cx = narrow ? cl + 32 : (cl + cr) / 2;
    // Memory line x: right of the content, never off screen. Where the screen is too tight for the @
    // and its label, right-side text gets a gutter so it wraps before reaching them.
    const vw = document.documentElement.clientWidth;
    const mx = Math.min(vw - 120, cr - scrollX + 110) + scrollX;
    const gutter = narrow ? 0 : Math.round(Math.max(0, Math.min(240, 290 - (vw - (cr - scrollX)))));
    if (board.style.getPropertyValue('--mem-gutter') !== `${gutter}px`) board.style.setProperty('--mem-gutter', `${gutter}px`);
    let x = 0, y = 0;

    const move = (tx: number, ty: number) => {
      if (Math.abs(tx - x) < 1) { if (ty > y) trace([[x, y], [x, ty]]); }
      else {
        const s = Math.sign(tx - x);
        const y1 = Math.max(y, ty - 2 * J - 28);
        trace([[x, y], [x, y1], [x + s * J, y1 + J], [tx - s * J, y1 + J], [tx, y1 + 2 * J], [tx, ty]]);
      }
      x = tx; y = Math.max(y, ty);
    };

    if (!narrow) {
      // Lead-in from the period in "nada.". If any hero text reaches further right than the period
      // (the name wrapped, or a long tagline), step right past it first so the line never crosses text.
      // The line leaves from the middle of the period, so the dot itself is the start node
      const [sx, sy] = inkCenter($('[data-origin]'));
      const fs = parseFloat(getComputedStyle($('.hero h1')).fontSize);
      const under = box($('[data-origin]')).b - fs * 0.18; // where the run used to start, just under the dot
      const copy = $('#hero-copy');
      const below = [...copy.children].filter((c) => c.tagName !== 'H1');
      const textRight = Math.max(...below.map((c) => Math.max(...rects(c).map((r) => r.right + scrollX), 0)));
      const limit = (box(copy).r + box($('#portrait')).l) / 2;
      const xc = Math.min(limit, Math.max(sx, textRight + 28));
      if (xc - sx > 1) {
        const yr = under + 14;
        trace([[sx, sy], [sx, yr], [xc - J, yr], [xc, yr + J]]);
        x = xc; y = yr + J;
      } else {
        const yr = under + 24;
        trace([[sx, sy], [sx, yr]]);
        x = sx; y = yr;
      }
    } else {
      x = cx; y = box($('.hero')).b;
      trace([[x, y - 8], [x, y]], { start: 'pad' });
    }

    // Walk top to bottom: About has items in both columns, so document order isn't vertical order
    const items = [...board.querySelectorAll<HTMLElement>('[data-head], [data-node], [data-branch], [data-fan], [data-sub]')]
      .filter((el) => el.matches('[data-fan]') || !el.closest('[data-fan]'))
      .map((el) => [el, (el.matches('[data-branch]') ? textBox(el.querySelector('b') ?? el) : box(el)).t] as const)
      .sort((a, b) => a[1] - b[1])
      .map(([el]) => el);
    for (const el of items) {
      if (el.matches('[data-head]')) {
        const nodeEl = el.querySelector('.lnode')!;
        const n = box(nodeEl);
        move(n.x, n.t);
        lights.push({ el: nodeEl, at: n.t });
        if (narrow) { if (el.hasAttribute('data-end')) break; y = n.b; continue; }
        const h = textBox(el.querySelector('h2')!, true);
        if (el.hasAttribute('data-end')) {
          // Read memory out: the memory line ends at Contact and feeds the title through tanh
          if (gates.length) {
            // The memory line, and the @ riding it, start at the first ⊕
            const t = trace([[mx, gates[0].y], [mx, h.y]], { head: true });
            traces.splice(traces.indexOf(t), 1); traces.unshift(t); // under the ⊕ gates
            trace([[mx - 26, h.y], [h.r + 16, h.y]], { branch: true, end: 'pad', label: 'tanh' });
            mem = { top: gates[0].y, end: h.y, x: mx };
            // "or pick a channel" runs a branch to the LinkedIn node hanging under the parked @
            const c = textBox($('#channel'));
            const tx = mx - 20, ty = h.y + 26 + 20 + 20 + 58, dy = c.y - ty;
            trace([[c.r + 12, c.y], [tx - Math.abs(dy), c.y], [tx, ty]], { branch: true, start: 'dot' });
          }
          break;
        }
        // Write gate: a branch from the title into ⊕ on the memory line
        const gt = trace([[h.r + 22, h.y], [mx - 8, h.y]], { branch: true, start: 'dot', plus: [mx, h.y], sec: el.closest('section')!.id });
        // `done`: how far the tip must reach for this branch to finish and its ⊕ to show
        // (+2: the tip eases in and stops just short of its target)
        gates.push({ y: h.y, name: el.querySelector('h2')!.textContent!.toLowerCase(), done: gt.y0 + gt.total + 2 });
        // Underline the title, then angle to the center line
        const uy = Math.round(h.b + 4), ex = h.r + 10;
        trace([[n.x, n.b], [n.x, uy], [ex, uy], [ex + J, uy + J], [cx - J, uy + J], [cx, uy + 2 * J]]);
        x = cx; y = uy + 2 * J;
      } else if (el.matches('[data-sub]')) {
        // Sub-layer: each Payramid award's title feeds a bus that lands on the "with Payramid" node
        if (narrow) continue;
        const awards = [...el.querySelectorAll('.award[data-via] b')].map((bEl) => textBox(bEl));
        const via = box(el.querySelector('.via .vn')!);
        const bx = via.l - 16;
        const ys = awards.map((a) => a.y);
        awards.forEach((a, k) => trace([[a.r + 10, a.y], [bx - J, a.y], [bx, a.y + (k ? -J : J)]], { start: 'dot', branch: true }));
        trace([[bx, ys[0] + J], [bx, ys[ys.length - 1] - J]], { branch: true });
        trace([[bx, via.y], [via.l - 2, via.y]], { branch: true });
      } else if (el.matches('[data-fan]')) {
        const f = box(el);
        move(cx, f.t);
        for (const lane of el.querySelectorAll('[data-lane]')) {
          const nodes = [...lane.querySelectorAll<HTMLElement>('[data-node]')];
          if (!nodes.length) continue;
          const lx = box(nodes[0]).x, dx = lx - cx, s = Math.sign(dx), ys = f.t, ye = f.b, a = Math.abs(dx);
          let pts: Pt[], laneTop: number, before: number;
          if (a < 1) { pts = [[cx, ys], [cx, ye]]; laneTop = ys; before = 0; }
          else {
            pts = [[cx, ys], [cx + s * J, ys + J], [lx - s * J, ys + J], [lx, ys + 2 * J], [lx, ye - 2 * J], [lx - s * J, ye - J], [cx + s * J, ye - J], [cx, ye]];
            laneTop = ys + 2 * J; before = 2 * J + SIDEWAYS * a;
          }
          const t = trace(pts, { branch: a >= 1 });
          for (const nd of nodes) {
            const nb = box(nd);
            lights.push({ el: nd, at: t.y0 + before + (nb.y - laneTop) });
            const unit = nd.closest('.unit')!;
            fanOut(nb.x, nb.y, unit.querySelector('.wts'), 0.9);
            fanOut(nb.x, nb.y, unit.querySelector('.feeds'), 0.9); // filtered: the projects it feeds
          }
        }
        y = f.b;
      } else if (el.matches('[data-branch]')) {
        const r = textBox(el.querySelector('b') ?? el);
        const side = (r.l + r.r) / 2 > cx ? 1 : -1;
        const yj = Math.max(y, Math.round(r.y) - J);
        move(cx, yj);
        const end: Pt = [side > 0 ? r.l - 12 : r.r + 12, yj + J];
        const bt = trace([[cx, yj], [cx + side * J, yj + J], end], { start: 'dot', end: 'pad', branch: true });
        lights.push({ el, at: bt.y0 + bt.total }); // its text appears when the branch reaches it
        fanOut(end[0], end[1], el.querySelector('.wts'), 1);
      } else if (el.closest('.awards')) {
        // The "with Payramid" node lights when the award bus reaches it
        lights.push({ el, at: box(el).y });
      } else {
        const n = box(el);
        move(cx, n.t);
        lights.push({ el, at: n.y - 6 });
        // A linked company name is underlined by a trace leaving the node's edge
        const row = el.closest('.row');
        const org = row?.querySelector('[data-org]');
        if (row && org) {
          const nm = textBox(org, true), side = (nm.l + nm.r) / 2 > cx ? 1 : -1, R = el.offsetWidth / 2;
          // Reach past whichever is longer: the company name or the role under it
          const roleRects = rects(row.querySelector('.role')!);
          const far = side > 0
            ? Math.max(nm.r, ...roleRects.map((r) => r.right + scrollX)) + 10
            : Math.min(nm.l, ...roleRects.map((r) => r.left + scrollX)) - 10;
          const uy = Math.round(nm.b + 6), sy = Math.max(n.y - R * 0.7, Math.min(uy, n.y + R * 0.7));
          const pts: Pt[] = [[cx + side * Math.sqrt(R * R - (sy - n.y) ** 2), sy]];
          if (Math.abs(uy - sy) > 0.5) pts.push([pts[0][0] + side * Math.abs(uy - sy), uy]);
          pts.push([far, uy]);
          trace(pts, { start: 'dot', end: 'pad' });
        }
      }
    }
    // Info with no node of its own (the bio, Contact's text, the footer) appears as the trace reaches its top
    for (const r of board.querySelectorAll('[data-reveal]')) lights.push({ el: r, at: box(r).t });
    build(b);
  }

  /** Turn the routed traces into SVG, in board coordinates. */
  function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, cls = '', parent: Element = g) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    if (cls) e.setAttribute('class', cls);
    parent.append(e);
    return e;
  }
  function build(b: Box) {
    g.replaceChildren();
    // The rail: the memory line's path ahead of the @, dashed until the @ writes it
    if (mem) el('path', { d: `M${mem.x},${mem.top}V${mem.end}` }, 'rail');
    g.setAttribute('transform', `translate(${-b.l} ${-b.t})`);
    for (const t of traces) {
      t.path = el('path', { d: 'M' + t.pts.map((p) => p.join(',')).join('L'), 'stroke-dasharray': '0 100000' }, 't' + (t.branch ? ' br' : ''));
      if (t.w) t.path.style.strokeWidth = String(t.w);
      const [sx, sy] = t.pts[0], [ex, ey] = t.pts[t.pts.length - 1];
      if (t.start === 'pad') t.startEl = el('circle', { cx: sx, cy: sy, r: 3.2 }, 'pad hid');
      if (t.start === 'dot') t.startEl = el('circle', { cx: sx, cy: sy, r: 1.8 }, 'jd hid');
      if (t.end === 'pad') t.endEl = el('circle', { cx: ex, cy: ey, r: 3.2 }, 'pad hid');
      if (t.label) { t.labelEl = el('text', { x: (sx + ex) / 2, y: sy - 8 }, 'lbl hid'); t.labelEl.textContent = t.label; }
    }
    // Gates go last so they sit on top of the memory line
    for (const t of traces) {
      if (!t.plus) continue;
      const [px, py] = t.plus;
      t.gateEl = el('g', { 'data-goto-sec': t.sec! }, 'gate hid');
      el('title', {}, '', t.gateEl).textContent = `jump to ${t.sec}`;
      el('circle', { cx: px, cy: py, r: 8 }, '', t.gateEl);
      el('path', { d: `M${px - 4},${py}H${px + 4}M${px},${py - 4}V${py + 4}` }, '', t.gateEl);
    }
    // The @ track spans the memory line; the sticky @ can't leave it (on phones the @ is fixed instead)
    if (mem) {
      memtrack.style.left = `${mem.x - 26 - b.l}px`;
      memtrack.style.top = `${mem.top - 26 - b.t}px`;
      memtrack.style.height = `${mem.end - mem.top + 52}px`;
    }
  }

  /*
   * Replays: when the skill filter changes, a region's lines retract into its top, then draw back
   * down from it. While a replay runs it caps how far the tip reaches inside its region. A replay
   * with no start time waits until the reader scrolls to its region.
   */
  function replay(region: HTMLElement, dir: 1 | -1, ms: number, t0: number | null, then?: () => void) {
    const b = box(region);
    replays.push({ el: region, dir, ms, t0, then, top: b.t, bottom: b.b, cap: dir > 0 ? -Infinity : Infinity });
    region.classList.add('replaying');
  }
  function reach(y: number) {
    for (const r of replays) if (y >= r.top - 1 && y < r.bottom) return Math.min(tip, r.cap);
    return tip;
  }
  function stepReplays(now: number) {
    for (const r of [...replays]) {
      const b = box(r.el); r.top = b.t; r.bottom = b.b;
      if (r.t0 == null) {
        if (r.top > scrollY + innerHeight * 0.72) { r.cap = -Infinity; continue; }
        r.t0 = now;
      }
      const p = Math.min(1, (now - r.t0) / r.ms);
      const e = r.dir > 0 ? 1 - (1 - p) ** 2 : p * p; // draw eases out, retract eases in
      r.cap = r.top + (r.bottom - r.top + REACH_PAST) * (r.dir > 0 ? e : 1 - e);
      if (p < 1) continue;
      replays.splice(replays.indexOf(r), 1);
      r.el.classList.remove('replaying');
      r.then?.();
    }
  }

  /**
   * Where the @ sits on the page. It rides mid-screen, but if the page bottoms out before Contact
   * reaches mid-screen, it slides down over the last half-screen of scroll so it lands on Contact.
   */
  function headY() {
    const mid = scrollY + innerHeight * 0.5;
    if (!mem) return mid;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    const short = mem.end - (maxScroll + innerHeight * 0.5);
    if (short <= 0) return mid;
    return mid + short * Math.max(0, Math.min(1, 1 - (maxScroll - scrollY) / (innerHeight * 0.5)));
  }

  /** Reveal everything the tip has passed. Once drawn, a trace is part of the page and scrolls with it. */
  function update() {
    const head = headY();
    for (const t of traces) {
      const at = reach(t.y0);
      const budget = (t.head ? Math.min(at, head) : at) - t.y0;
      let drawn = 0;
      if (budget > 0) {
        for (let k = 1; k < t.pts.length; k++) {
          const seg = t.costs[k] - t.costs[k - 1];
          const f = seg ? Math.max(0, Math.min(1, (budget - t.costs[k - 1]) / seg)) : 1;
          drawn += f * t.lens[k];
          if (f < 1) break;
        }
      }
      if (Math.abs(drawn - t.drawn) > 0.25) { t.path!.setAttribute('stroke-dasharray', `${drawn} 100000`); t.drawn = drawn; }
      const done = budget >= t.total;
      t.startEl?.classList.toggle('hid', budget <= 0);
      t.endEl?.classList.toggle('hid', !done);
      t.gateEl?.classList.toggle('hid', !done);
      t.labelEl?.classList.toggle('hid', budget < t.total * 0.5);
    }
    for (const l of lights) {
      const on = reach(l.at) >= l.at;
      if (on !== l.el.hasAttribute('data-lit')) l.el.toggleAttribute('data-lit', on);
    }
    markSection();
    if (mem) {
      memEl.style.setProperty('--slide', `${head - (scrollY + innerHeight * 0.5)}px`);
      memEl.classList.toggle('parked', head >= mem.end - 1);
      let last = '';
      for (const gt of gates) if (gt.y <= head + 1) last = gt.name;
      readout.textContent = last ? `c ← ${last}` : 'c';
    }
  }

  function frame(now = performance.now()) {
    raf = 0;
    // The @ waits on the first ⊕, so when that ⊕ is on screen its branch draws in right away
    const first = gates[0] && gates[0].y < scrollY + innerHeight ? gates[0].done : 0;
    // At the very bottom everything left is on screen, so the trace finishes; it also keeps up with the @
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 ? document.documentElement.scrollHeight : 0;
    const target = reduced ? 1e9 : Math.max(scrollY + innerHeight * 0.72, first, end, headY());
    if (target > tip) tip = reduced ? target : Math.min(target, tip + 2 + (target - tip) * 0.09);
    stepReplays(now);
    update();
    // Waiting replays don't keep the loop running; scrolling wakes it
    const animating = replays.some((r) => r.t0 != null);
    if (animating || (!reduced && tip < target - 0.5)) raf = requestAnimationFrame(frame);
  }
  const schedule = () => { if (!raf && alive) raf = requestAnimationFrame(frame); };
  /** Size and route from the real layout: hidden nodes and text are offset until the trace reaches them. */
  const measure = () => {
    board.classList.add('measuring');
    sizePortrait();
    route();
    board.classList.remove('measuring');
  };
  const relayout = () => { measure(); update(); markSection(true); schedule(); };

  /** The current section is the last one whose top has passed 40% of the screen. */
  function markSection(force = false) {
    let id = 'home';
    const nearBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    for (const a of navLinks) {
      const sec = document.getElementById(a.dataset.sec!);
      if (sec && sec.getBoundingClientRect().top <= innerHeight * 0.4) id = a.dataset.sec!;
    }
    if (nearBottom) id = 'contact';
    if (id === current && !force) return;
    current = id;
    if (id === 'projects') { projLink.classList.remove('changed'); memEl.classList.remove('changed'); } // seen it
    for (const a of navLinks) a.setAttribute('aria-current', String(a.dataset.sec === id));
  }

  // The @ hub: a mouse previews it on hover; a click or tap pins it open. Escape, a click
  // outside, or picking a section closes it.
  const setOpen = (on: boolean) => { memEl.classList.toggle('open', on); atBtn.setAttribute('aria-expanded', String(on)); };
  const onAt = () => setOpen(!memEl.classList.contains('open'));
  const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') memEl.classList.add('hover'); };
  const onLeave = () => memEl.classList.remove('hover');
  const onDown = (e: PointerEvent) => { if (!memEl.contains(e.target as Node)) setOpen(false); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !memEl.classList.contains('open')) return;
    setOpen(false);
    atBtn.focus();
  };
  const onPick = (e: MouseEvent) => {
    const a = (e.target as Element).closest('a');
    if (!a) return;
    setOpen(false);
    memEl.classList.remove('hover');
    if (e.detail) a.blur(); // a mouse or tap pick; keyboard focus stays put
  };
  // A ⊕ gate on the memory line jumps to its section
  const onGate = (e: MouseEvent) => {
    const gate = (e.target as Element).closest<SVGElement>('[data-goto-sec]');
    if (gate) document.getElementById(gate.dataset.gotoSec!)?.scrollIntoView({ behavior: smooth(), block: 'start' });
  };
  // In-page jumps scroll instead of changing the hash (the hash is the router's)
  const onJump = (e: MouseEvent) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-jump]');
    if (!a) return;
    e.preventDefault();
    // The brand link goes to the very top of the page, not to the hero's box below it
    if (a.getAttribute('href') === '#home') {
      window.scrollTo({ top: 0, behavior: smooth() });
      return;
    }
    // "with Payramid" falls back to Projects when a filter left Payramid out
    const to = document.querySelector(a.getAttribute('href')!) ?? document.getElementById('projects');
    to?.scrollIntoView({ behavior: smooth(), block: a.classList.contains('via') ? 'center' : 'start' });
  };

  /**
   * Skill filter: the skill network retracts, Skills and Projects re-render, the trace is rerouted,
   * then the network draws back out of the node. The new project rows draw in when the reader gets there.
   */
  function setFilter(cat: SkillTag, from: 'skills' | 'projects') {
    if (switching) return;
    const swap = () => {
      const anchor = from === 'projects' ? document.getElementById('projects') : null;
      const anchorTop = anchor?.getBoundingClientRect().top ?? 0, oldBottom = box(fanEl).b;
      const before = picksFor(activeCat).map((p) => p.name).join();
      activeCat = activeCat === cat ? null : cat;
      commit(activeCat);
      // Content below Skills moved; keep what was already drawn there drawn
      tip += Math.max(0, box(fanEl).b - oldBottom);
      if (!reduced) { replay(fanEl, 1, 750, performance.now()); replay(listEl, 1, 1100, null); }
      relayout();
      const node = fanEl.querySelector<HTMLElement>(`[data-cat="${cat}"]`)!;
      if (anchor) scrollBy({ top: anchor.getBoundingClientRect().top - anchorTop, behavior: 'instant' });
      else {
        const r = node.getBoundingClientRect();
        if (r.top < 90 || r.bottom > innerHeight - 40) node.scrollIntoView({ block: 'center', behavior: smooth() });
      }
      node.focus({ preventScroll: true });
      const list = picksFor(activeCat).map((p) => p.name);
      if (list.join() !== before && current !== 'projects') { projLink.classList.add('changed'); memEl.classList.add('changed'); }
      liveEl.textContent = activeCat ? `Projects re-picked for ${activeCat}: ${list.join(', ')}.` : 'Showing all skills and the usual projects.';
      switching = false;
      schedule();
    };
    if (reduced) return swap();
    switching = true;
    replay(fanEl, -1, 300, performance.now(), swap);
    schedule();
  }

  atBtn.addEventListener('click', onAt);
  memEl.addEventListener('pointerenter', onEnter);
  memEl.addEventListener('pointerleave', onLeave);
  secsEl.addEventListener('click', onPick);
  svg.addEventListener('click', onGate);
  board.addEventListener('click', onJump);
  addEventListener('pointerdown', onDown);
  addEventListener('keydown', onKey);
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', relayout);
  const ro = new ResizeObserver(relayout);
  ro.observe(board);
  document.fonts.ready.then(() => {
    if (!alive) return;
    measure();
    tip = traces.length ? traces[0].y0 : 0;
    update();
    schedule();
  });

  return {
    setFilter,
    destroy() {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      atBtn.removeEventListener('click', onAt);
      memEl.removeEventListener('pointerenter', onEnter);
      memEl.removeEventListener('pointerleave', onLeave);
      secsEl.removeEventListener('click', onPick);
      svg.removeEventListener('click', onGate);
      board.removeEventListener('click', onJump);
      removeEventListener('pointerdown', onDown);
      removeEventListener('keydown', onKey);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', relayout);
    },
  };
}
