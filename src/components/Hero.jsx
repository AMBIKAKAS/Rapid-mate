import heroArt from '../assets/illustrations/Home 2.svg';
import Button from './Button.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="container hero-section">
      <div className="hero">
        <div className="hero__copy">
          <h1 className="display">Your reliable delivery partner for hassle-free logistics &amp; on-time deliveries.</h1>
          <p className="hero__lead capitalize">
            Be it speedy food deliveries from your favorite restaurants, hassle-free relocations, or reliable
            logistics, we are your trusted partner—just one tap away!
          </p>
          <div className="hero__actions">
            <Button href="#app">Try Free Trial</Button>
            <Button href="#services" variant="outline">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="11.1" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path className="hero__play" d="M9 6.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L9.9 6.1a.6.6 0 0 0-.9.5Z" />
              </svg>
              View Demo
            </Button>
          </div>
        </div>
        <img className="hero__art" src={heroArt} width="850" height="440" alt="Rapidmate couriers delivering by truck, scooter and bicycle" />
      </div>
    </section>
  );
}
