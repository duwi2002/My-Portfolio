import { researchFocus } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Microscope, Shield, Zap, Target } from 'lucide-react';
import './Research.css';

export default function Research() {
  const ref = useScrollReveal();

  return (
    <section id="research" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="research__label">
            <Microscope className="icon-inline" size={18} /> Research
          </span>
          <h2 className="section-title">Research Focus</h2>
          <p className="section-subtitle">
            Bridging academia and industry through applied research
          </p>
        </div>

        <div className="research__card glass-card reveal">
          <div className="research__badge">{researchFocus.badge}</div>
          <h3 className="research__title">{researchFocus.title}</h3>
          <p className="research__desc">{researchFocus.description}</p>

          <div className="research__metrics">
            {researchFocus.metrics.map((metric) => (
              <div key={metric.title} className="research__metric">
                <div className="research__metric-icon">
                  {metric.title === 'Safety' && <Shield size={20} />}
                  {metric.title === 'Efficiency' && <Zap size={20} />}
                  {metric.title === 'Reliability' && <Target size={20} />}
                </div>
                <div className="research__metric-content">
                  <span className="research__metric-title">{metric.title}</span>
                  <span className="research__metric-detail">{metric.detail}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="research__visual">
            <svg className="research__diagram" viewBox="0 0 400 120" fill="none">
              {/* Network nodes */}
              <circle cx="50" cy="60" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
              <circle cx="130" cy="30" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="130" cy="90" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="200" cy="60" r="15" stroke="currentColor" strokeWidth="2" opacity="0.6" fill="rgba(0,240,255,0.05)" />
              <circle cx="270" cy="30" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="270" cy="90" r="8" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="350" cy="60" r="12" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
              {/* Connections */}
              <line x1="62" y1="55" x2="122" y2="33" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="62" y1="65" x2="122" y2="87" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="138" y1="34" x2="185" y2="55" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="138" y1="86" x2="185" y2="65" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="215" y1="55" x2="262" y2="33" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="215" y1="65" x2="262" y2="87" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="278" y1="34" x2="338" y2="55" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              <line x1="278" y1="86" x2="338" y2="65" stroke="currentColor" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
              {/* Labels */}
              <text x="200" y="64" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace" opacity="0.5">AI</text>
              <text x="50" y="64" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="monospace" opacity="0.4">IN</text>
              <text x="350" y="64" textAnchor="middle" fill="currentColor" fontSize="6" fontFamily="monospace" opacity="0.4">OUT</text>
            </svg>
          </div>

          <div className="research__card-glow" />
        </div>
      </div>
    </section>
  );
}
