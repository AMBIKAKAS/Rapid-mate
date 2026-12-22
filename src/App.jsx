import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import Stats from './components/Stats.jsx';
import AppDownload from './components/AppDownload.jsx';
import Services from './components/Services.jsx';
import Sustainability from './components/Sustainability.jsx';
import Blogs from './components/Blogs.jsx';
import Testimonials from './components/Testimonials.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Categories />
        <Stats />
        <AppDownload />
        <Services />
        <Sustainability />
        <Blogs />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
