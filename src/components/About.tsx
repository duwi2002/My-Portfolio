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
              <img src={developerProfile.avatarUrl} alt={developerProfile.name} className="about__avatar-img" />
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
