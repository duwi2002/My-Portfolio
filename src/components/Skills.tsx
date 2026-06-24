import { skillsData } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Zap } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="skills__label">What I Work With</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Tools and technologies I use to bring ideas to life
          </p>
        </div>

        <div className="skills__grid">
          {skillsData.map((skill, idx) => (
            <div
              key={skill.name}
              className={`skills__card glass-card reveal reveal-delay-${(idx % 4) + 1}`}
            >
              <div className="skills__icon">{skill.icon || <Zap size={24} />}</div>
              <span className="skills__name">{skill.name}</span>
              <div className="skills__shine" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
