import { useState, useEffect } from 'react';
import '../styles/components.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#hero" className="logo" onClick={() => scrollTo('hero')}>
          bruno<span>.</span>silva
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#sobre" onClick={() => scrollTo('sobre')}>Sobre</a></li>
          <li><a href="#projetos" onClick={() => scrollTo('projetos')}>Projetos</a></li>
          <li><a href="#experiencia" onClick={() => scrollTo('experiencia')}>Experiência</a></li>
          <li><a href="#contato" onClick={() => scrollTo('contato')}>Contato</a></li>
          <li>
            <a
              href="https://github.com/BrunoSilva77"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost nav-cta"
            >
              GitHub ↗
            </a>
          </li>
        </ul>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
