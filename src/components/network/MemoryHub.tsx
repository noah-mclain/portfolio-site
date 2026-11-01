import { Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { navLinks, profile, socials } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { trackEvent } from '@/lib/analytics';

const ICONS = { github: Github, linkedin: Linkedin } as const;

/**
 * The @: the memory cell riding the memory line, and the page's nav. Open, sections fan up,
 * the theme node hangs off its right side and contact fans down. Opening, closing, `parked` and
 * the current section are handled by the network engine.
 */
export function MemoryHub() {
  const { theme, toggle } = useTheme();
  return (
    <div className="memtrack" id="memtrack">
      <aside className="memcell" id="mem" aria-label="Menu">
        <button type="button" className="at" id="mem-at" aria-expanded="false" aria-controls="mem-secs" aria-label="Menu: sections, theme and contact">@</button>
        {/* What the memory last stored: "c ← skills" */}
        <span className="readout" id="readout" aria-hidden="true" />
        <nav className="secs" id="mem-secs" aria-label="Sections">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} data-jump="" data-sec={l.href.slice(1)}><span>{l.label.toLowerCase()}</span></a>
          ))}
        </nav>
        {/* Shows the theme it switches to */}
        <button type="button" className="theme-node" id="theme" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
        <div className="items">
          <a className="mail" href={`mailto:${profile.email}`} data-label={profile.email} aria-label="Email" onClick={() => trackEvent('email_click')}>
            <Mail aria-hidden="true" />
          </a>
          {socials.map((s) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS];
            return (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" data-label={s.label.toLowerCase()} aria-label={s.label}
                onClick={() => trackEvent(`social_${s.icon}_click`)}>
                {Icon && <Icon aria-hidden="true" />}
              </a>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
