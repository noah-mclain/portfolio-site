import { rankProjects, skillsIn } from '@/lib/picks';
import type { SkillTag } from '@/types';
import { LayerHead, vars } from './parts';

/** Category lanes either side of the center line. */
const SIDES: [string, SkillTag[]][] = [
  ['l', ['Machine Learning & AI', 'Frameworks & Libraries', 'Programming Languages', 'Database']],
  ['r', ['Backend', 'Frontend', 'Cloud & DevOps', 'Professional Skills']],
];

interface Props {
  cat: SkillTag | null;
  /** A category node was clicked: filter to it, or clear the filter if it's the one on. */
  onFilter: (cat: SkillTag) => void;
}

/** Hidden layer 1. Each category node fans out to its skills; filtered, one category sits on the center line. */
export function Skills({ cat, onFilter }: Props) {
  const lanes: [string, SkillTag[]][] = cat ? [['c', [cat]]] : SIDES;
  const toProjects = () => document.getElementById('projects')?.scrollIntoView({ block: 'start' });
  return (
    <section className="layer" id="skills">
      <LayerHead node="h₁" eyebrow="Hidden layer 1" title="Skills" />
      <div className="split" data-fan="" id="skill-fan">
        {lanes.map(([side, cats]) => (
          <div key={side} className={`lane ${side}`} data-lane="">
            {cats.map((c, i) => {
              const on = c === cat;
              const feeds = on ? rankProjects(c).length : 0;
              return (
                <div className="unit" key={c} style={vars({ '--r': i + 1 })}>
                  <button type="button" className="snode" data-node="" data-cat={c} aria-pressed={on}
                    aria-label={on ? 'Show all skills' : `Filter projects by ${c}`} onClick={() => onFilter(c)} />
                  <div className="txt">
                    <h3>{c}</h3>
                    <ul className="wts">
                      {skillsIn(c).map((n) => <li key={n}><span className="sd" /><span>{n}</span></li>)}
                    </ul>
                    {on && (
                      <button type="button" className="repick" onClick={toProjects}>
                        feeds {feeds} project{feeds === 1 ? '' : 's'} ↓
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
