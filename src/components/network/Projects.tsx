import { projects } from '@/data/projects';
import { trackEvent } from '@/lib/analytics';
import { matchedSkills, picksFor, projectId } from '@/lib/picks';
import type { Project, SkillTag } from '@/types';
import { LayerHead, rich, span } from './parts';

interface Props {
  cat: SkillTag | null;
  /** "show all" was clicked: clear the skill filter. */
  onClear: () => void;
}

/** Hidden layer 3: the usual picks, or the best matches for the skill filter. */
export function Projects({ cat, onClear }: Props) {
  const eyebrow = cat ? (
    <>Hidden layer 3 · <span className="filt">picked for {cat}</span><button type="button" className="clear" onClick={onClear}>show all</button></>
  ) : 'Hidden layer 3';
  return (
    <section className="layer" id="projects">
      <LayerHead node="h₃" eyebrow={eyebrow} title="Projects" />
      <ol className="rows" id="projects-list">
        {picksFor(cat).map((p, i) => <Row key={p.name} p={p} i={i} cat={cat} />)}
      </ol>
      {/* The engine announces filter changes here */}
      <p className="sr" id="live" aria-live="polite" />
      <div className="more" data-reveal="">
        <a className="nb" href="#/projects" onClick={() => trackEvent('view_all_projects')}>
          <span className="nd" /><span className="ed" /><span className="lb">All {projects.length} projects</span>
        </a>
      </div>
    </section>
  );
}

/** One project; text and screenshot swap sides each row. Rows without a screenshot show text only. Filtered, it says why it was picked. */
export function Row({ p, i, cat }: { p: Project; i: number; cat: SkillTag | null }) {
  const text = i % 2 ? 'left' : 'right', pic = i % 2 ? 'right' : 'left';
  const href = p.repo ?? p.link;
  return (
    <li className="row" id={projectId(p.name)}>
      <div className="rail"><span className="dot" data-node="" /><span className="year">{p.period?.match(/\d{4}/)?.[0]}</span></div>
      {p.image && <figure className={`${pic} shot`}><img src={p.image} alt={`${p.name} preview`} loading="lazy" /></figure>}
      <div className={`${text} body`}>
        <h3>
          {href ? <a href={href} target="_blank" rel="noopener" onClick={() => trackEvent(`project_repo_${p.name}`)}>{p.name}</a> : p.name}{' '}
          {p.status && <span className="status-dot">{p.status.replace('-', ' ')}</span>}
        </h3>
        <p className="core"><span className="cn" aria-hidden="true" /><span>{p.hook ?? p.tagline}</span></p>
        {cat && <p className="matched">matched: {matchedSkills(p, cat).slice(0, 3).join(' · ')}</p>}
        <p className="dates">{span(p.period)}</p>
        <ul className="lines">{p.keyPoints.map((l) => <li key={l} data-branch="">{rich(l)}</li>)}</ul>
        {/* Open by default: the stack is what a skimming reader looks for. Clicking the label folds it away. */}
        <details className="stack" data-branch="" open>
          <summary><b>Stack</b></summary>
          <ul className="wts">{p.tech.map((t) => <li key={t}><span className="sd" /><span>{t}</span></li>)}</ul>
        </details>
      </div>
    </li>
  );
}
