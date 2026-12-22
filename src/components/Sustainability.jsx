import { fleet } from '../data/content.js';
import './Sustainability.css';

export default function Sustainability() {
  return (
    <section id="sustainability" className="eco-section">
      <div className="container">
        <h2 className="display eco__title">Commitment to Sustainability: Our Eco-Friendly Fleet</h2>
        <div className="eco">
          {fleet.map(({ title, text, image, width }) => (
            <article className="eco__card" key={title}>
              <img src={image} width={width} alt="" loading="lazy" />
              <h3>{title}</h3>
              <p className="capitalize">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
