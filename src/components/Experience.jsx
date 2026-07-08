import { experience } from '../data/resumeData';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">03 · Experience</p>
          <h2 className="section__title">Where I've put it into practice</h2>
        </div>

        <div className="timeline">
          {experience.map((item, i) => (
            <div key={item.id} className={`timeline__item reveal reveal-delay-${(i % 3) + 1}`}>
              <div className="timeline__marker">
                <span className="timeline__dot" />
                {i !== experience.length - 1 && <span className="timeline__line" />}
              </div>

              <div className="timeline__card glass hoverable">
                <div className="timeline__card-head">
                  <div>
                    <h3 className="timeline__role">{item.role}</h3>
                    <p className="timeline__org">{item.org}</p>
                  </div>
                  <span className="timeline__type">{item.type}</span>
                </div>

                <ul className="timeline__points">
                  {item.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                <div className="timeline__tech">
                  {item.tech.map((t) => (
                    <span key={t} className="timeline__tech-chip">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
