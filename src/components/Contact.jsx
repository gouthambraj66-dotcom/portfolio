import { useState } from 'react';
import { profile } from '../data/resumeData';
import { Icon } from './Icons';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = 'Please enter a valid email.';
    }
    if (!form.message.trim()) next.message = 'Please add a short message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Frontend-only: no backend wired up. Simulate a send so the
    // interaction feels complete for demo/portfolio purposes.
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm(initialForm);
    }, 900);
  };

  const contactDetails = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: 'Phone', value: profile.phone, href: `tel:+91${profile.phone}` },
    { icon: 'linkedin', label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
    { icon: 'github', label: 'GitHub', value: profile.githubLabel, href: profile.github },
    { icon: 'location', label: 'Location', value: profile.location, href: null },
  ];

  return (
    <section id="contact" className="section section-bg-alt">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">08 · Contact</p>
          <h2 className="section__title">Let's talk data</h2>
          <p className="section__desc">
            Have a role, a dataset, or a dashboard idea? I'd love to hear about it.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__details reveal">
            {contactDetails.map((item) => {
              const content = (
                <>
                  <span className="contact__detail-icon">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span>
                    <strong>{item.label}</strong>
                    <span className="contact__detail-value">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="contact__detail hoverable glass"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="contact__detail glass">
                  {content}
                </div>
              );
            })}
          </div>

          <form className="contact__form glass reveal reveal-delay-2" onSubmit={handleSubmit} noValidate>
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && <span id="name-error" className="contact__error">{errors.name}</span>}
              </div>

              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && <span id="email-error" className="contact__error">{errors.email}</span>}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me a bit about the opportunity or project..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && <span id="message-error" className="contact__error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn--primary contact__submit" disabled={status === 'sending'}>
              {status === 'sending' ? (
                'Sending...'
              ) : (
                <>
                  <Icon name="send" size={17} /> Send Message
                </>
              )}
            </button>

            {status === 'sent' && (
              <p className="contact__success" role="status">
                <Icon name="check" size={16} /> Thanks! This form is frontend-only, so please also reach out directly via email.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
