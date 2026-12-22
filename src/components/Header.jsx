import { useEffect, useRef, useState } from 'react';
import { businessSolutions, navLinks } from '../data/content.js';
import Button from './Button.jsx';
import Logo from './Logo.jsx';
import './Header.css';

function UsFlag() {
  return (
    <svg className="header__flag" viewBox="0 0 32 24" aria-hidden="true">
      <rect width="32" height="24" fill="#F7FCFF" />
      {[0, 3.67, 7.33, 11, 14.67, 18.33, 22].map((y) => <rect key={y} y={y} width="32" height="2" fill="#E31D1C" />)}
      <rect width="20" height="13" fill="#2E42A5" />
      {[2, 6, 10].map((y) => [2, 6, 10, 14, 18].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#F7FCFF" />))}
      {[4, 8].map((y) => [4, 8, 12, 16].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.9" fill="#F7FCFF" />))}
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const headerRef = useRef(null);

  const closeAll = () => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && closeAll();
    const onPointerDown = (event) => !headerRef.current.contains(event.target) && closeAll();
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <header id="top" ref={headerRef}>
      <p className="promo">50% off sale. Get inspired and try out new things.</p>
      <div className="container">
        <div className="header">
          <Logo />
          <button
            type="button"
            className="header__toggle"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>

          <div id="site-menu" className={`header__menu ${menuOpen ? 'is-open' : ''}`}>
            <nav aria-label="Main">
              <ul className="header__links">
                <li className="header__dropdown">
                  <button
                    type="button"
                    className="header__link"
                    aria-expanded={solutionsOpen}
                    aria-controls="solutions-menu"
                    onClick={() => setSolutionsOpen(!solutionsOpen)}
                  >
                    Business Solutions
                    <svg className="header__chevron" viewBox="0 0 14 8" aria-hidden="true">
                      <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <ul id="solutions-menu" className="header__submenu" hidden={!solutionsOpen}>
                    {businessSolutions.map((label) => (
                      <li key={label}><a href="#services" onClick={closeAll}>{label}</a></li>
                    ))}
                  </ul>
                </li>
                {navLinks.map(({ label, href }) => (
                  <li key={label}><a className="header__link" href={href} onClick={closeAll}>{label}</a></li>
                ))}
              </ul>
            </nav>
            <div className="header__actions">
              <span className="header__locale" aria-label="Language: English"><UsFlag />EN</span>
              <Button href="#contact" onClick={closeAll}>Get in Touch</Button>
              <a className="header__login" href="#">Log in</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
