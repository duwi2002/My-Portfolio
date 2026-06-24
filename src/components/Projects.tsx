import { projectsData } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Folder } from 'lucide-react';
import './Projects.css';

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="projects__label">My Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A collection of projects that showcase my skills and passion
          </p>
        </div>

        <div className="projects__grid">
          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className={`projects__card glass-card reveal reveal-delay-${(idx % 3) + 1}`}
            >
              <div className="projects__card-header">
                <span className="projects__emoji">{project.image || <Folder size={32} />}</span>
                <div className="projects__card-links">
                  <a href="#" className="projects__link" title="View Code">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </a>
                  <a href="#" className="projects__link" title="Live Demo">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className="projects__title">{project.title}</h3>
              <p className="projects__desc">{project.description}</p>

              <div className="projects__tech">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className="projects__card-glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
