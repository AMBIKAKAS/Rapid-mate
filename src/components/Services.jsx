import scooter from '../assets/illustrations/scooter.svg';
import { services } from '../data/content.js';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="container">
      <h2 className="display services__title">Discover efficiency With Rapidmate: transforming your workflow seamlessly</h2>
      <div className="services">
        <img className="services__scooter" src={scooter} alt="" />
        {services.map(({ title, text, image, width, accent }) => (
          <article className="service" key={title}>
            <div className="service__copy">
              <h3 className={accent ? 'is-accent' : undefined}>{title}</h3>
              <p className="capitalize">{text}</p>
            </div>
            <img className="service__art" src={image} style={{ '--art-width': width }} alt="" loading="lazy" />
          </article>
        ))}
      </div>
    </section>
  );
}
