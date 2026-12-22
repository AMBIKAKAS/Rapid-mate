import { stats } from '../data/content.js';
import './Stats.css';

export default function Stats() {
  return (
    <section className="stats-section" aria-label="Rapidmate in numbers">
      <ul className="container stats">
        {stats.map(({ value, label }) => (
          <li key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
