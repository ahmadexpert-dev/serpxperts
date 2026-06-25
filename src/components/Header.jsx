import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'process', label: 'Process' },
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

const MODES = ['dark', 'light', 'cyber'];
const MODE_EMOJI = { dark: '🌙', light: '☀', cyber: '⚡' };

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [mode, setMode] = useState(() => localStorage.getItem('serpx_mode') || 'dark');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    MODES.forEach((m) => document.body.classList.remove(`mode-${m}`));
    document.body.classList.add(`mode-${mode}`);
    localStorage.setItem('serpx_mode', mode);
  }, [mode]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);

      if (!isHome) return;
      const scrollY = window.scrollY + 100;
      document.querySelectorAll('section[id]').forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          setActive(section.id);
        }
      });
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const goToSection = (id) => (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  const cycleMode = () => {
    setMode((current) => MODES[(MODES.indexOf(current) + 1) % MODES.length]);
  };

  return (
    <>
      <header className={`header ${scrolled ? 'header-scrolled' : ''}`} role="banner">
        <div className="header-inner">
          <Link to="/" className="logo" aria-label="SERPXperts Home">
            <div className="logo-mark">⚡</div>
            <span className="logo-text">
              <span>SERP</span>Xperts
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Main Navigation">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`/#${s.id}`}
                className={`nav-link ${isHome && active === s.id ? 'active' : ''}`}
                onClick={goToSection(s.id)}
              >
                {s.label}
              </a>
            ))}
            <NavLink to="/blog" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Blog
            </NavLink>
            <a href="/#contact" className="btn btn-primary" style={{ marginLeft: '0.5rem' }} onClick={goToSection('contact')}>
              Get Started
            </a>
          </nav>

          <div className="header-actions">
            <button className="mode-toggle" aria-label="Toggle theme mode" onClick={cycleMode}>
              {MODE_EMOJI[mode]}
            </button>
            <button
              className={`mobile-toggle ${mobileOpen ? 'active' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <nav id="mobile-nav" className={`mobile-nav ${mobileOpen ? 'active' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile menu">
        {SECTIONS.map((s) => (
          <a key={s.id} href={`/#${s.id}`} className="nav-link" onClick={goToSection(s.id)}>
            {s.label}
          </a>
        ))}
        <Link to="/blog" className="nav-link" onClick={() => setMobileOpen(false)}>
          Blog
        </Link>
        <a
          href="/#contact"
          className="btn btn-primary"
          style={{ marginTop: '1rem', textAlign: 'center' }}
          onClick={goToSection('contact')}
        >
          Get Started →
        </a>
      </nav>
    </>
  );
}
