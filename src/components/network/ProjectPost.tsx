import { useEffect } from 'react';
import { postProjects, slug } from '@/data/projects';
import { useTheme } from '@/hooks/useTheme';
import type { Project } from '@/types';
import '@/styles/network.css';
import { NodeLink, SiteFoot, span } from './parts';

function Hero({ project }: { project: Project }) {
  return <figure className={`post-hero${project.image ? '' : ' no-image'}`}>
    {project.image ? <img src={project.image} alt={`${project.name} interface`} /> : <><span>{project.name.split(/\s+/).map((part) => part[0]).join('')}</span><small>no interface · ran in a camera window</small></>}
  </figure>;
}

export function ProjectPost({ project }: { project: Project }) {
  useTheme(); // apply the saved theme on a direct visit
  const index = postProjects.indexOf(project);
  const previous = postProjects[index - 1];
  const next = postProjects[index + 1];
  useEffect(() => {
    const priorTitle = document.title;
    document.title = `${project.name} · nada`;
    return () => { document.title = priorTitle; };
  }, [project.name]);

  return (
    <div className="board post-board">
      <a className="brand" href="#home">nada<span>.</span></a>
      <main className="project-post">
        <div className="post-back"><NodeLink href="#/projects">Back to archive</NodeLink></div>
        <header className="post-head">
          <p className="eyebrow">project · {project.period?.match(/\d{4}/)?.[0]}</p>
          <h1>{project.name}</h1>
          <div className="post-meta">{project.status && <span className={`zig-status ${project.status === 'ongoing' ? 'ongoing' : project.status === 'on-hold' ? 'hold' : ''}`}>{project.status.replace('-', ' ')}</span>}<span>{span(project.period)}</span></div>
        </header>
        <Hero project={project} />
        <div className="post-grid">
          <article className="post-prose">
            <p className="post-lede">{project.description}</p>
            <h2>What I built</h2>
            <ul className="post-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.gallery?.map((item) => <figure className="post-figure" key={item.src}><img src={item.src} alt={`${project.name}: ${item.caption}`} loading="lazy" /><figcaption>{item.caption}</figcaption></figure>)}
            {project.writeup?.map((section, i) => <section className="post-section" key={section.heading ?? i}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.figures?.map((item) => <figure className="post-figure" key={item.src}><img src={item.src} alt={`${project.name}: ${item.caption}`} loading="lazy" /><figcaption>{item.caption}</figcaption></figure>)}
            </section>)}
          </article>
          <aside className="post-side">
            <section><b>Stack</b><ul className="post-tech">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul></section>
            <section><b>Links</b><div className="post-links">
              {project.repo && <NodeLink href={project.repo} target="_blank" rel="noopener">github</NodeLink>}
              {project.site && <NodeLink href={project.site} target="_blank" rel="noopener">site</NodeLink>}
            </div></section>
          </aside>
        </div>
        <nav className="post-nav" aria-label="Project navigation">
          {previous ? <NodeLink href={`#/projects/${slug(previous.name)}`}>← {previous.name}</NodeLink> : <span />}
          {next && <NodeLink href={`#/projects/${slug(next.name)}`}>{next.name} →</NodeLink>}
        </nav>
      </main>
      <SiteFoot />
    </div>
  );
}
