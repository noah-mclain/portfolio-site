import { projectId, rankProjects, skillsIn } from '@/lib/picks';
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
  return (
    <section className="layer" id="skills">
      <LayerHead node="h₁" eyebrow="Hidden layer 1" title="Skills" />
      <div className="split" data-fan="" id="skill-fan">
        {lanes.map(([side, cats]) => (
          <div key={side} className={`lane ${side}`} data-lane="">
            {cats.map((c, i) => {
              const on = c === cat;
              const feeds = on ? rankProjects(c) : [];
              return (
                <div className="unit" key={c} style={vars({ '--r': i + 1 })}>
                  <button type="button" className="snode" data-node="" data-cat={c} aria-pressed={on}
                    aria-label={on ? 'Show all skills' : `Filter projects by ${c}`} onClick={() => onFilter(c)} />
                  <div className="txt">
                    <h3>{c}</h3>
                    <ul className="wts">
                      {skillsIn(c).map((n) => <li key={n}><span className="sd" /><span>{n}</span></li>)}
                    </ul>
                    {/* Filtered: the projects this category now feeds branch off the node too */}
                    {on && (
                      <>
                        <p className="feeds-label">feeds →</p>
                        <ul className="wts feeds">
                          {feeds.map((p) => (
                            <li key={p.name}><span className="sd" /><a href={`#${projectId(p.name)}`} data-jump="">{p.name}</a></li>
                          ))}
                        </ul>
                      </>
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
