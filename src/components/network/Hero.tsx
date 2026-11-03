import portrait from '@/assets/portrait.webp';
import { profile } from '@/data/profile';
import { trackEvent } from '@/lib/analytics';
import { NodeLink } from './parts';

/** The hero. The trace starts at the period in "nada." (data-origin); the engine sizes the portrait. */
export function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero-copy" id="hero-copy">
        <p className="status lc"><i />{profile.availability}</p>
        <h1 className="lc">
          Hey, I'm <span className="name">{profile.firstName}</span><span data-origin="">.</span>
        </h1>
        <p className="title lc">{profile.title}</p>
        <p className="tagline">{profile.tagline}</p>
        <div className="nbs">
          <NodeLink primary href="#projects" data-jump="">View my work</NodeLink>
          <NodeLink href={profile.resumeUrl} target="_blank" rel="noopener" onClick={() => trackEvent('view_cv')}>View CV</NodeLink>
        </div>
      </div>
      <div className="portrait" id="portrait">
        <img src={portrait} alt={profile.fullName} />
      </div>
    </header>
  );
}
