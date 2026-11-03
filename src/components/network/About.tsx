import { awards, education } from '@/data/education';
import { profile } from '@/data/profile';
import { LayerHead, LogoNode, Weight, vars } from './parts';

/** The input layer: bio and education on the left, awards on the right. Languages, location and certifications live on the CV. */
export function About() {
  const edu = education[0];
  const [first, second] = edu.schools;
  const ranked = [...awards].sort((a, b) => a.place - b.place);
  // Awards won with Payramid feed one sub-node, which sits beside them
  const viaRows = ranked.flatMap((a, i) => (a.via ? [i + 1] : []));
  return (
    <section className="layer" id="about">
      <LayerHead node="x" eyebrow="Input layer" title="About" />
      <div className="row about">
        <div className="left about-left">
          <p className="bio" data-reveal="">{profile.bio}</p>
          <ul className="facts">
            <li className="fact" data-branch="">
              <b>Education</b>
              <ul className="wts">
                {/* A dual degree: both school logos feed one node */}
                {second && (
                  <li className="dual">
                    <LogoNode {...first} />
                    <span className="link-edge" /><span className="vn" />
                    <span className="dual-label">dual degree</span>
                    <span className="vn" /><span className="link-edge" />
                    <LogoNode {...second} />
                  </li>
                )}
                <Weight><span>{edu.degree.replace(/\s*\(.*\)/, '')}{edu.honors ? ' with Honors' : ''}</span></Weight>
                <Weight><span>{edu.startDate} to {edu.endDate}{edu.gpa ? ` · GPA ${edu.gpa}` : ''}</span></Weight>
              </ul>
            </li>
          </ul>
        </div>
        <ul className="right facts">
          <li className="fact" data-branch="">
            <b>Awards</b>
            <div className="awards" data-sub="">
              <ul className="wts">
                {ranked.map((a) => {
                  // The organizer links to the announcement; the year is already in the title
                  const parts = a.issuer.split(' · ');
                  if (parts.length > 1) parts.pop();
                  return (
                    <li className="award" key={a.name} data-via={a.via}>
                      <a className="lg medal" href={a.source} target="_blank" rel="noopener" data-name={parts.join(', ')}>{a.place}</a>
                      <div>
                        <b className="wt-main">{a.name}</b>
                        <ul className="wts sub-wts">
                          <Weight>
                            <a className="wt-link" href={a.source} target="_blank" rel="noopener">{parts[0]} ↗</a>
                          </Weight>
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {viaRows.length > 0 && (
                <a className="via" href="#payramid" data-jump="" data-node=""
                  style={vars({ '--via-rows': `${viaRows[0]} / ${viaRows[viaRows.length - 1] + 1}` })}>
                  <span className="vn" /><span>with Payramid</span>
                </a>
              )}
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
