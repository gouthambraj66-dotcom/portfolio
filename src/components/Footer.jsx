import { profile, socials, navLinks } from '../data/resumeData';
import { Icon } from './Icons';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo">GB</span>
            <div>
              <p className="footer__name">{profile.name}</p>
              <p className="footer__title">{profile.title} · {profile.location}</p>
            </div>
          </div>

          <ul className="footer__nav">
            {navLinks.slice(0, 6).map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="footer__socials">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="footer__social"
                aria-label={s.label}
              >
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p className="footer__built">Built with React &amp; a lot of coffee.</p>
        </div>
      </div>
    </footer>
  );
}
