import { useState } from 'react';
import { projects } from '../data/resumeData';
import { Icon } from './Icons';
import './Projects.css';

function ProjectImage({ project }) {
  const [active, setActive] = useState(0);
  const hasImages = project.images && project.images.length > 0;

  if (!hasImages) {
    return (
      <div className="project-card__image project-card__image--placeholder">
        <Icon name="database" size={34} />
        <span>Preview coming soon</span>
      </div>
    );
  }

  return (
    <div className="project-card__image">
      <img src={project.images[active]} alt={`${project.title} screenshot ${active + 1}`} />
      {project.images.length > 1 && (
        <div className="project-card__dots">
          {project.images.map((_, i) => (
            <button
              key={i}
              className={`project-card__dot ${i === active ? 'project-card__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Show screenshot ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section section-bg-alt">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">04 · Projects</p>
          <h2 className="section__title">Things I've shipped end-to-end</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`project-card glass hoverable reveal reveal-delay-${(i % 3) + 1}`}
            >
              <ProjectImage project={project} />

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-card__tech-chip">{t}</span>
                  ))}
                </div>

                <ul className="project-card__features">
                  {project.features.map((f, idx) => (
                    <li key={idx}>
                      <Icon name="check" size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  {project.github ? (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                      <Icon name="github" size={16} /> GitHub
                    </a>
                  ) : (
                    <span className="btn btn--ghost btn--sm btn--disabled" aria-disabled="true">
                      <Icon name="github" size={16} /> Repo private
                    </span>
                  )}

                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
                      <Icon name="external" size={16} /> Live Demo
                    </a>
                  ) : (
                    <span className="btn btn--primary btn--sm btn--disabled" aria-disabled="true">
                      <Icon name="external" size={16} /> No live demo
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
