import { useEffect, useRef, useState } from 'react';
import { skillGroups, softSkills } from '../data/resumeData';
import { Icon } from './Icons';
import './Skills.css';

function SkillCard({ group, index }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`skill-card glass hoverable reveal reveal-delay-${(index % 4) + 1}`}
    >
      <div className="skill-card__head">
        <span className="skill-card__icon">
          <Icon name={group.icon} size={20} />
        </span>
        <h3>{group.title}</h3>
      </div>

      <ul className="skill-card__list">
        {group.skills.map((skill) => (
          <li key={skill.name} className="skill-bar">
            <div className="skill-bar__label">
              <span>{skill.name}</span>
              <span className="skill-bar__pct">{inView ? skill.level : 0}%</span>
            </div>
            <div className="skill-bar__track">
              <div
                className="skill-bar__fill"
                style={{ width: inView ? `${skill.level}%` : '0%' }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section section-bg-alt">
      <div className="container">
        <div className="section__header reveal">
          <p className="eyebrow">02 · Skills</p>
          <h2 className="section__title">The stack behind every dashboard</h2>
          <p className="section__desc">
            Grouped the way a Data Analyst actually works — from raw query to
            polished report.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.id} group={group} index={i} />
          ))}
        </div>

        <div className="soft-skills reveal">
          <h3 className="soft-skills__title">Soft Skills</h3>
          <div className="soft-skills__tags">
            {softSkills.map((skill) => (
              <span key={skill} className="soft-skills__tag">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
