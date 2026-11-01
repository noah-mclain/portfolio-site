import { awards, certifications, education, languages } from '@/data/education';
import { profile } from '@/data/profile';
import type { Language } from '@/types';
import { LayerHead, LogoNode, Weight } from './parts';

/** Language edges get thicker the stronger the language. */
const EDGE: Record<Language['proficiency'], number> = { Native: 2.6, Fluent: 1.7, Intermediate: 1, Basic: 0.7 };

/** The input layer: bio, education, languages and location on the left; certifications and awards on the right. */
export function About() {
  const edu = education[0];
  const [first, second] = edu.schools;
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
                <Weight><span>{edu.degree.split(' ')[0]}{edu.honors ? ' with Honors' : ''}</span></Weight>
                {edu.major && <Weight><span>{edu.major} major</span></Weight>}
                <Weight><span>{edu.startDate} to {edu.endDate}</span></Weight>
                {edu.gpa && <Weight><span>GPA {edu.gpa}/4.0</span></Weight>}
              </ul>
            </li>
            <li className="fact" data-branch="">
              <b>Languages</b>
              <ul className="wts">
                {languages.map((l) => (
                  <Weight key={l.name} w={EDGE[l.proficiency]}>
                    <span>{l.name}</span><span className="lvl">{l.proficiency}</span>
                  </Weight>
                ))}
              </ul>
            </li>
            <li className="fact" data-branch=""><b>Based in {profile.location}</b></li>
          </ul>
        </div>
        <ul className="right facts">
          <li className="fact" data-branch="">
            <b>Certifications</b>
            <ul className="wts">
              {certifications.map((c) => (
                <li key={c.name}>
                  <LogoNode name={c.issuer} url={c.url} logo={c.logo} />
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          </li>
          <li className="fact" data-branch="">
            <b>Awards</b>
            {/* Both awards feed one sub-node: Payramid */}
            <div className="awards" data-sub="">
              <ul className="wts">
                {[...awards].sort((a, b) => a.place - b.place).map((a) => {
                  const parts = a.issuer.split(' · ');
                  const date = parts.pop();
                  return (
                    <li className="award" key={a.name}>
                      <a className="lg medal" href={a.source} target="_blank" rel="noopener" data-name={parts.join(', ')}>{a.place}</a>
                      <div>
                        <b className="wt-main">{a.name}</b>
                        <ul className="wts sub-wts">
                          <Weight><span>{parts[0]}</span></Weight>
                          <Weight><span>{date}</span></Weight>
                          <Weight><a className="wt-link" href={a.source} target="_blank" rel="noopener">Read announcement ↗</a></Weight>
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <a className="via" href="#payramid" data-jump="" data-node=""><span className="vn" /><span>with Payramid</span></a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
