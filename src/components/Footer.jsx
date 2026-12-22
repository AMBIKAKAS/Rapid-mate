import { footerColumns } from '../data/content.js';
import Button from './Button.jsx';
import Logo from './Logo.jsx';
import './Footer.css';

const socials = [
  { name: 'X', href: 'https://x.com', path: 'M2 2h7l5 7 6-7h3l-7.6 8.7L24 22h-7l-5.5-7.6L5 22H2l8.1-9.3ZM6 4l12 16h2L8 4Z' },
  { name: 'Apple', href: 'https://www.apple.com', path: 'M17 0q.4 3-1.5 5T11.6 6.8q-.3-2.7 1.5-4.7T17 0ZM21 8.2q-2.7 1.7-2.7 4.7 0 3.6 3.3 5-1 2.8-2.8 4.9-1.3 1.3-3 .6-2.6-1.2-5 0-1.7.8-3.1-.7Q3 17.5 3 12.7 3.6 7 8.4 6.8q1.4 0 3.7 1.1 1.8-1 4.2-1.1 3 .1 4.7 1.4Z' },
  { name: 'Instagram', href: 'https://www.instagram.com', path: 'M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4Zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM18.3 4.3a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com', path: 'M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.5 8.5V19H8V9.5ZM6.2 4.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM10 9.5V19h3.4v-5q0-2 1.6-2t1.6 2v5H20v-5.6q0-4.1-3.6-4.2-2 0-3 1.6V9.5Z' },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__top">
          <h2>Your premier partner for seamless delivery and logistics, Just a Tap Away</h2>
          <Button href="mailto:hello@maxwell.com">Get in Touch</Button>
        </div>

        <div className="footer__main">
          <div className="footer__contact">
            <Logo />
            <p><span>Email</span><a href="mailto:hello@maxwell.com">hello@maxwell.com</a></p>
            <p><span>Phone Number</span><a href="tel:+12018953801">+1 (201) 895-3801</a></p>
            <ul className="footer__socials">
              {socials.map(({ name, href, path }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={name}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            {footerColumns.map(({ title, links }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>© 2024 rapidmate Inc.</p>
          <ul>
            {['Terms of Service', 'Privacy Policy', 'Cookies'].map((label) => <li key={label}><a href="#contact">{label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
