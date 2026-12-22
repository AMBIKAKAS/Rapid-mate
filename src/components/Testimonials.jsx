import { testimonials } from '../data/content.js';
import './Testimonials.css';

function Rating({ value }) {
  return (
    <div className="rating" role="img" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={star <= value ? 'is-filled' : undefined} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0l2.7 8.3h8.7l-7 5.1 2.7 8.3-7.1-5.1-7.1 5.1 2.7-8.3-7-5.1h8.7z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <h2 className="testimonials__title">Testimonials</h2>
        <div className="testimonials">
          {testimonials.map(({ name, rating, avatar, quote }) => (
            <figure className="testimonial" key={name}>
              <img src={avatar} width="182" height="182" alt="" loading="lazy" />
              <figcaption>{name}</figcaption>
              <Rating value={rating} />
              <blockquote>“{quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
