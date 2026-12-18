import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Gamepad2, Home, Info, Menu, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { useSound } from '../hooks/useSound';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/games', label: 'All Games', icon: Gamepad2 },
  { to: '/progress', label: 'My Progress', icon: Award },
  { to: '/about', label: 'About', icon: Info },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { soundOn, toggleSound } = useSound();

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close with Escape for keyboard users.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="Little Learners — home">
          <span className="brand__mark" aria-hidden="true">
            <Sun size={26} strokeWidth={2.6} />
          </span>
          <span className="brand__text">
            <span className="brand__name">Little Learners</span>
            <span className="brand__tag">Play · Learn · Grow</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`sound-toggle${soundOn ? ' is-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
            title={soundOn ? 'Sound is on' : 'Sound is off'}
          >
            {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
            <span className="sound-toggle__label">{soundOn ? 'Sound on' : 'Sound off'}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <ul className="mobile-nav__list">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `mobile-nav__link${isActive ? ' is-active' : ''}`
                    }
                  >
                    <Icon size={20} />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mobile-nav__footer">
              <span>Sound effects and gentle voices help little readers.</span>
              <button
                type="button"
                className={`sound-toggle${soundOn ? ' is-on' : ''}`}
                onClick={toggleSound}
                aria-pressed={soundOn}
              >
                {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                {soundOn ? 'On' : 'Off'}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
