import { categories } from '../data/content.js';
import './Categories.css';

export default function Categories() {
  return (
    <section className="container categories-section" aria-label="What we deliver">
      <ul className="categories">
        {categories.map(({ label, icon, fullCard }) => (
          <li key={label}>
            <a className={fullCard ? 'category category--full' : 'category'} href="#services">
              <img src={icon} height="120" alt={fullCard ? label : ''} />
              {!fullCard && <span>{label}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
