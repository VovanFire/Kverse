import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';

const NAV_LINKS = [
  { to: '/idols', label: 'Айдолы' },
  { to: '/groups', label: 'Группы' },
  { to: '/soloists', label: 'Соло' },
  { to: '/companies', label: 'Компании' },
  { to: '/news', label: 'Новости' },
  { to: '/comebacks', label: 'Камбэки' },
  { to: '/awards', label: 'Награды' },
  { to: '/albums', label: 'Альбомы' },
  { to: '/concerts', label: 'Концерты' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled ? 'py-3 glass' : 'py-6 bg-transparent'
      )}
    >
      <div className="container-kv flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMenuOpen(false)}>
          <span className="text-xl font-display font-semibold tracking-tightest">
            K<span className="text-gradient">VERSE</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                clsx(
                  'px-4 py-2 text-sm rounded-full transition-colors',
                  isActive
                    ? 'text-white bg-white/10'
                    : 'text-white/55 hover:text-white hover:bg-white/5'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/search"
            aria-label="Поиск"
            className="grid place-items-center h-10 w-10 rounded-full hover:bg-white/5 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>
          <Link
            to="/favorites"
            aria-label="Избранное"
            className="hidden sm:grid place-items-center h-10 w-10 rounded-full hover:bg-white/5 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={menuOpen}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-full hover:bg-white/5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass mt-3"
          >
            <div className="container-kv py-4 flex flex-col gap-1">
              {[...NAV_LINKS, { to: '/search', label: 'Поиск' }, { to: '/favorites', label: 'Избранное' }, { to: '/about', label: 'О проекте' }].map(
                (link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="px-2 py-2.5 text-white/70 hover:text-white text-sm"
                  >
                    {link.label}
                  </NavLink>
                )
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
