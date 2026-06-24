import { useState, type FormEvent } from 'react';
import { developerProfile } from '../data';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const ref = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <div className="section-header reveal">
          <span className="contact__label">
            <Mail className="icon-inline" size={18} /> Contact
          </span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind? Let's discuss and bring your ideas to life
          </p>
        </div>

        <div className="contact__inner reveal">
          <div className="contact__info">
            <div className="contact__info-card glass-card">
              <div className="contact__info-item">
                <div className="contact__info-icon"><Mail size={20} /></div>
                <div className="contact__info-content">
                  <span className="contact__info-label">Email</span>
                  <span className="contact__info-value">{developerProfile.email}</span>
                </div>
              </div>

              <div className="contact__info-item">
                <div className="contact__info-icon"><Phone size={20} /></div>
                <div className="contact__info-content">
                  <span className="contact__info-label">Phone</span>
                  <span className="contact__info-value">{developerProfile.phone}</span>
                </div>
              </div>

              <div className="contact__info-item">
                <div className="contact__info-icon"><MapPin size={20} /></div>
                <div className="contact__info-content">
                  <span className="contact__info-label">Location</span>
                  <span className="contact__info-value">{developerProfile.location}</span>
                </div>
              </div>
            </div>

            <div className="contact__availability glass-card">
              <div className="contact__status">
                <span className="contact__status-dot" />
                <span className="contact__status-text">Available for freelance</span>
              </div>
              <p className="contact__availability-text">
                I'm currently open to new opportunities and exciting projects.
              </p>
            </div>
          </div>

          <form className="contact__form glass-card" onSubmit={handleSubmit}>
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="firstName" className="contact__field-label">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  className="contact__input"
                  placeholder="John"
                  required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="lastName" className="contact__field-label">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  className="contact__input"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="email" className="contact__field-label">Email Address</label>
              <input
                type="email"
                id="email"
                className="contact__input"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message" className="contact__field-label">Your Message</label>
              <textarea
                id="message"
                className="contact__textarea"
                rows={5}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary contact__submit ${submitted ? 'contact__submit--sent' : ''}`}
            >
              {submitted ? (
                <><Check className="icon-inline" size={18} /> Message Sent!</>
              ) : (
                <><Send className="icon-inline" size={18} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
