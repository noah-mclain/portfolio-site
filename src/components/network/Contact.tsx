import { profile, socials } from '@/data/profile';
import { trackEvent } from '@/lib/analytics';
import { LayerHead, NodeLink } from './parts';

/** The output layer. The memory line ends here and reads out through tanh into the title. */
export function Contact() {
  const year = new Date().getFullYear();
  return (
    <>
      <section className="layer" id="contact">
        <LayerHead node="ŷ" eyebrow="Output" title="Let's talk" className="tight center" end />
        <div className="contact-body">
          <p data-reveal="">I'm open to AI/ML roles, research collaborations, and weird ideas.</p>
          <div className="nbs" data-reveal="">
            <NodeLink primary href={`mailto:${profile.email}`} onClick={() => trackEvent('email_click')}>Email me</NodeLink>
            <NodeLink href={profile.resumeUrl} target="_blank" rel="noopener" onClick={() => trackEvent('view_cv')}>View CV</NodeLink>
          </div>
          {/* Phones have no memory line, so the socials are listed here instead */}
          <div className="nbs socials" data-reveal="">
            {socials.map((s) => (
              <NodeLink key={s.label} href={s.href} target="_blank" rel="noopener" onClick={() => trackEvent(`social_${s.icon}_click`)}>
                {s.label} ↗
              </NodeLink>
            ))}
          </div>
          <p className="channel" id="channel" data-reveal="">Or pick a channel<span aria-hidden="true">→</span></p>
        </div>
      </section>
      <footer className="foot" data-reveal="">
        <p className="lc">© {year} {profile.fullName}</p>
        <p>Built with React, TypeScript &amp; a lot of coffee.</p>
      </footer>
    </>
  );
}
