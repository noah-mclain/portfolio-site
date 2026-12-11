import { lazy, Suspense, useEffect, useState } from 'react';
import { Archive } from '@/components/network/Archive';
import { Home } from '@/components/network/Home';
import { ProjectPost } from '@/components/network/ProjectPost';
import { postProjects, slug } from '@/data/projects';

// Decorative only, fetched and mounted once the main thread is idle so it
// never competes with first paint.
const CircuitBackground = lazy(() => import('@/components/layout/CircuitBackground'));

function useIdleMount() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(id);
  }, []);
  return ready;
}

/**
 * Tiny hash router: `#/projects` shows the archive, anything else the main
 * page. Hash routing keeps back/forward working on GitHub Pages without a
 * server-side fallback.
 */
function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export default function App() {
  const idle = useIdleMount();
  const hash = useHashRoute();
  const match = hash.match(/^#\/projects\/(.*)$/);
  const projectSlug = match?.[1].replace(/\/$/, '');
  // A project without a write-up has no page: its URL falls back to the archive.
  const project = projectSlug ? postProjects.find((candidate) => slug(candidate.name) === projectSlug) : undefined;
  const isArchive = hash === '#/projects' || Boolean(match && !project);
  const isPost = Boolean(project);

  useEffect(() => {
    if (isArchive || isPost) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // Leaving the archive for a section link (e.g. "Back home" -> #projects): the section
    // only exists after this render, so the browser couldn't jump to it on hashchange.
    const target = window.location.hash.slice(1);
    // "home" is the top of the page, not the hero's box (which sits below the page's top padding).
    if (target === 'home') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else if (target && !target.startsWith('/')) {
      document.getElementById(target)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
    }
  }, [isArchive, isPost, project]);

  return (
    <>
      {idle && (
        <Suspense fallback={null}>
          <CircuitBackground />
        </Suspense>
      )}
      {isArchive ? (
        <main>
          <Archive />
        </main>
      ) : project ? (
        <ProjectPost project={project} />
      ) : (
        // The home page is one network: the @ is its nav, and it has its own footer
        <main>
          <Home />
        </main>
      )}
    </>
  );
}
