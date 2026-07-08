import { certifications } from '../data/resumeData';
import { Icon } from './Icons';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section section-bg-alt">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">06 · Certifications</p>
          <h2 className="section__title">Credentials & publications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <div key={cert.id} className={`cert-card glass hoverable reveal reveal-delay-${(i % 3) + 1}`}>
              <span className="cert-card__icon">
                <Icon name="paper" size={22} />
              </span>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
