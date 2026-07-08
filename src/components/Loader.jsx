import './Loader.css';

/**
 * Full-screen "dashboard boot" loader. Purely presentational — App.jsx
 * controls how long it stays mounted.
 */
export default function Loader({ isLoading }) {
  return (
    <div className={`loader ${isLoading ? '' : 'loader--hidden'}`} aria-hidden={!isLoading}>
      <div className="loader__mark">
        <span className="loader__bar" style={{ '--i': 0 }} />
        <span className="loader__bar" style={{ '--i': 1 }} />
        <span className="loader__bar" style={{ '--i': 2 }} />
        <span className="loader__bar" style={{ '--i': 3 }} />
      </div>
      <p className="loader__text">
        <span className="loader__prompt">$</span> loading portfolio<span className="loader__dots">...</span>
      </p>
    </div>
  );
}
