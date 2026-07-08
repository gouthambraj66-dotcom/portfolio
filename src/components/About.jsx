import { about, profile } from '../data/resumeData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">01 · About</p>
          <h2 className="section__title">The story behind the dashboards</h2>
        </div>

        <div className="about__grid">
          <div className="about__text reveal">
            <h3 className="about__subhead">Professional Summary</h3>
            <p>{about.summary}</p>

            <h3 className="about__subhead">Career Objective</h3>
            <p>{about.objective}</p>

            <h3 className="about__subhead">Beyond Work</h3>
            <p>{about.personal}</p>

            <div className="about__tags">
              {profile.languages.map((lang) => (
                <span key={lang} className="about__tag">{lang}</span>
              ))}
            </div>
          </div>

          <div className="about__stats reveal reveal-delay-2">
            {about.stats.map((stat) => (
              <div key={stat.label} className="about__stat glass hoverable">
                <span className="about__stat-value">
                  {stat.value}
                  <span className="about__stat-suffix">{stat.suffix}</span>
                </span>
                <span className="about__stat-label">{stat.label}</span>
                <span className="about__stat-caption">{stat.caption}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
