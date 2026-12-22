import homeArt from '../assets/illustrations/Home.svg';
import StoreBadge from './StoreBadge.jsx';
import './AppDownload.css';

export default function AppDownload() {
  return (
    <section id="app" className="app-section">
      <div className="container app">
        <img className="app__art" src={homeArt} width="626" height="635" alt="Rapidmate courier riding a delivery scooter" loading="lazy" />
        <div className="app__copy">
          <h2 className="app__title">Rapidmate Now at Your Fingertips!</h2>
          <p className="app__text">Download the app today on the App Store and Play Store.</p>
          <div className="app__badges">
            <StoreBadge store="play" />
            <StoreBadge store="apple" />
          </div>
        </div>
      </div>
    </section>
  );
}
