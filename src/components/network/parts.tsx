import type { AnchorHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { profile } from '@/data/profile';

/** Text with **double asterisks** around key terms, rendered with those terms in bold. */
export const rich = (s: string) => s.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

/** "May 2024 – Feb 2025" or "Sept 2025 → present" in the network's words: "May 2024 to Feb 2025", "Sept 2025 to now". */
export const span = (period = '') => period.replace(' → present', ' to now').replace(/ [–→] /, ' to ');

/** A CSS custom property set inline, e.g. `vars({ '--r': 2 })`. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** A button drawn as a node: a pad, an edge and a label. The primary one fills its pad. */
export function NodeLink({ primary, children, className = '', ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { primary?: boolean; 'data-jump'?: string }) {
  return (
    <a className={`nb${primary ? ' primary' : ''} ${className}`.trim()} {...rest}>
      <span className="nd" />
      <span className="ed" />
      <span className="lb">{children}</span>
    </a>
  );
}

/** A logo node for an institution: opens its site; its name shows after a hover. */
export function LogoNode({ name, url, logo }: { name: string; url?: string; logo?: string }) {
  return (
    <a className="lg" href={url} target="_blank" rel="noopener" data-name={name}>
      {logo && <span className="logo" style={vars({ '--logo': `url('${logo}')` })} />}
    </a>
  );
}

/** A section title on the trace: the layer's node, an eyebrow and the title. */
export function LayerHead({ node, eyebrow, title, className = '', end }: { node: string; eyebrow: ReactNode; title: string; className?: string; end?: boolean }) {
  return (
    <div className={`lhead ${className}`.trim()} data-head="" data-end={end ? '' : undefined}>
      <span className="lnode">{node}</span>
      <div className="titles">
        <p className="eyebrow lc">{eyebrow}</p>
        <h2 className="lc">{title}</h2>
      </div>
    </div>
  );
}

/** A weight: a sub-node dot and its text. */
export function Weight({ children, w }: { children: ReactNode; w?: number }) {
  return (
    <li data-w={w}>
      <span className="sd" />
      {children}
    </li>
  );
}

/** The page footer: a closing node, then the copyright. */
export function SiteFoot() {
  return (
    <footer className="foot" data-reveal="">
      <p className="lc">© {new Date().getFullYear()} {profile.fullName}</p>
      <p>Built with React, TypeScript &amp; a lot of coffee.</p>
    </footer>
  );
}
