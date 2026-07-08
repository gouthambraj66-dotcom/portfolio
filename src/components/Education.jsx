import { education } from '../data/resumeData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">05 · Education</p>
          <h2 className="section__title">Academic background</h2>
        </div>

        <div className="edu-timeline">
          {education.map((edu, i) => (
            <div key={edu.id} className={`edu-timeline__item reveal reveal-delay-${(i % 3) + 1}`}>
              <span className="edu-timeline__year">{edu.year}</span>
              <div className="edu-timeline__node">
                <span className="edu-timeline__dot" />
              </div>
              <div className="edu-timeline__card glass hoverable">
                <h3>{edu.degree}</h3>
                <p className="edu-timeline__institute">{edu.institute}</p>
                <span className="edu-timeline__score">{edu.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
