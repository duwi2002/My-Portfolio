import { developerProfile } from '../data';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__content">
          <a href="#home" className="footer__logo">
            <span className="footer__logo-bracket">&lt;</span>
            OualiCode
            <span className="footer__logo-bracket"> /&gt;</span>
          </a>
          <p className="footer__desc">
            Building digital experiences that matter.
          </p>
        </div>

        <div className="footer__links">
          <a href="#about" className="footer__link">About</a>
          <a href="#projects" className="footer__link">Projects</a>
          <a href="#contact" className="footer__link">Contact</a>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} {developerProfile.name}. All rights reserved.
          </p>
          <div className="footer__socials">
            {/* Same socials as hero, simplified */}
            <a href="#" className="footer__social-link" title="GitHub">GitHub</a>
            <span className="footer__separator">•</span>
            <a href="#" className="footer__social-link" title="LinkedIn">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
