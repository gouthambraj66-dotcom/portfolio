import { profile, heroIntro, typewriterRoles } from '../data/resumeData';
import useTypewriter from '../hooks/useTypewriter';
import { Icon } from './Icons';
import './Hero.css';

// Values behind the ambient bar-chart signature — purely decorative,
// evokes a live Power BI widget without claiming to be real data.
const AMBIENT_BARS = [40, 65, 30, 80, 55, 95, 45, 70, 60, 85, 35, 75];

export default function Hero() {
  const typed = useTypewriter(typewriterRoles);

  return (
    <section id="home" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__ambient-chart" aria-hidden="true">
        {AMBIENT_BARS.map((h, i) => (
          <span key={i} className="hero__ambient-bar" style={{ '--h': `${h}%`, '--i': i }} />
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__content reveal">
          <p className="eyebrow">Data Analyst · Bengaluru, India</p>
          <h1 className="hero__title">
            Hi, I'm <span className="hero__title-name">{profile.name.split(' ')[0]} B</span>
            <br />
            I build clarity out of <span className="hero__title-accent">data</span>.
          </h1>

          <p className="hero__role-line">
            <span className="hero__prompt">&gt;</span>
            <span className="hero__typed">{typed}</span>
            <span className="hero__caret" aria-hidden="true" />
          </p>

          <p className="hero__intro">{heroIntro}</p>

          <div className="hero__actions">
            <a
              href={profile.resumeFile}
              download
              className="btn btn--primary"
            >
              <Icon name="download" size={18} />
              Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Me
            </a>
          </div>

          <div className="hero__meta">
            <a href={`mailto:${profile.email}`} className="hero__meta-item">
              <Icon name="mail" size={16} /> {profile.email}
            </a>
            <span className="hero__meta-item">
              <Icon name="location" size={16} /> {profile.location}
            </span>
          </div>
        </div>

        <div className="hero__visual reveal reveal-delay-2">
          <div className="hero__photo-card glass">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="hero__photo" />
            <div className="hero__photo-badge">
              <span className="hero__photo-badge-dot" />
              Open to work
            </div>
          </div>

          <div className="hero__stat-chip glass hero__stat-chip--top">
            <Icon name="database" size={18} />
            <div>
              <strong>SQL · Power BI</strong>
              <span>Core stack</span>
            </div>
          </div>

          <div className="hero__stat-chip glass hero__stat-chip--bottom">
            <Icon name="chart" size={18} />
            <div>
              <strong>IPL Dashboard</strong>
              <span>Featured project</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </section>
  );
}
