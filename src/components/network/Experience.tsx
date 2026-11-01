import { experience } from '@/data/experience';
import { LayerHead, rich, vars } from './parts';

/** Hidden layer 2: one row per role, alternating sides of the center line. */
export function Experience() {
  return (
    <section className="layer" id="experience">
      <LayerHead node="h₂" eyebrow="Hidden layer 2" title="Experience" />
      <ol className="rows">
        {experience.map((e, i) => (
          <li className="row" key={e.organization}>
            <div className="rail">
              <span className="node" data-node="">
                {e.logo && <span className="logo" style={vars({ '--logo': `url('${e.logo}')` })} />}
              </span>
              <span className="year">{e.startDate.split(' ')[1]}</span>
            </div>
            <div className={`${i % 2 ? 'right' : 'left'} body`}>
              {/* The engine underlines the company name with a trace from the node */}
              <h3><a href={e.url} target="_blank" rel="noopener" data-org="">{e.organization}</a></h3>
              <p className="role">{e.role}</p>
              {e.context && <p className="ctx">{e.context}</p>}
              <p className="dates lc">{e.startDate} to {e.endDate}</p>
              <ul className="lines">
                {e.takeaways.map((t) => <li key={t} data-branch="">{rich(t)}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
