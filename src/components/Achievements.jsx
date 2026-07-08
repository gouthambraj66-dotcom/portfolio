import { achievements } from '../data/resumeData';
import { Icon } from './Icons';
import './Achievements.css';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">07 · Achievements</p>
          <h2 className="section__title">Milestones worth mentioning</h2>
        </div>

        <div className="achv-grid">
          {achievements.map((item, i) => (
            <div key={item.id} className={`achv-card glass hoverable reveal reveal-delay-${(i % 4) + 1}`}>
              <span className="achv-card__icon">
                <Icon name={item.icon} size={22} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
