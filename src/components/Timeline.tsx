import { timelineData } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GraduationCap } from 'lucide-react';
import './Timeline.css';

export default function Timeline() {
  const ref = useScrollReveal();

  return (
    <section id="timeline" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="timeline__label">
            <GraduationCap className="icon-inline" size={18} /> Education
          </span>
          <h2 className="section-title">My Journey</h2>
          <p className="section-subtitle">
            Academic milestones that shaped my career
          </p>
        </div>

        <div className="timeline">
          <div className="timeline__line" />
          {timelineData.map((item, idx) => (
            <div
              key={idx}
              className={`timeline__item reveal reveal-delay-${idx + 1}`}
            >
              <div className="timeline__dot">
                <div className="timeline__dot-inner" />
              </div>
              <div className="timeline__card glass-card">
                <span className="timeline__year">{item.year}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__institution">{item.institution}</p>
                {item.details && (
                  <p className="timeline__details">{item.details}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
