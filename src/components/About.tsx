import { developerProfile } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="section">
      <div className="container about__inner" ref={ref}>
        <div className="about__visual">
          <div className="about__image-glow" />
          <div className="about__image-frame animate-float">
            <div className="about__image-inner">
              <svg className="about__avatar-svg" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.3" />
                <ellipse cx="100" cy="72" rx="32" ry="36" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                <circle cx="88" cy="68" r="3" fill="currentColor" opacity="0.7" />
                <circle cx="112" cy="68" r="3" fill="currentColor" opacity="0.7" />
                <path d="M92 82 Q100 90 108 82" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6" />
                <path d="M68 108 Q60 140 80 165 L120 165 Q140 140 132 108" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4" strokeDasharray="6 4" />
                {/* Decorative elements */}
                <circle cx="30" cy="30" r="6" stroke="currentColor" strokeWidth="1" opacity="0.2" />
                <circle cx="170" cy="170" r="8" stroke="currentColor" strokeWidth="1" opacity="0.15" />
                <rect x="155" y="25" width="15" height="15" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.15" />
              </svg>
            </div>
          </div>
        </div>

        <div className="about__content reveal">
          <span className="about__label">About Me</span>
          <h2 className="section-title">
            Passionate about crafting<br />
            <span className="accent-dot">digital experiences</span>
          </h2>

          <p className="about__bio">
            {developerProfile.bio}
          </p>

          <div className="about__stats">
            <div className="about__stat glass-card">
              <span className="about__stat-value">{developerProfile.stats.education}</span>
              <span className="about__stat-label">Certifications</span>
            </div>
            <div className="about__stat glass-card">
              <span className="about__stat-value">{developerProfile.stats.experience}</span>
              <span className="about__stat-label">Experience</span>
            </div>
            <div className="about__stat glass-card">
              <span className="about__stat-value">{developerProfile.stats.projects}</span>
              <span className="about__stat-label">Projects</span>
            </div>
          </div>

          <div className="about__actions">
            <a href="#contact" className="btn btn-outline">
              Let's Talk →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
