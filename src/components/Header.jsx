import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, WhatsappIcon } from '../icons.jsx';
import { WHATSAPP_URL } from '../data.js';

const MENU_LINKS = [
  { href: '#looks', label: 'The looks' },
  { href: '#services', label: 'Services & pricing' },
  { href: '#callouts', label: 'Callouts' },
  { href: '#book', label: 'Book an appointment' }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [panelPos, setPanelPos] = useState({ left: 0, origin: 'top right' });
  const toggleRef = useRef(null);
  const pillRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const hero = document.querySelector('.hero');
      setScrolled(y > 24);
      setOnDark(hero ? hero.getBoundingClientRect().bottom > 88 : false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('load', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen) return undefined;
    const place = () => {
      const pill = pillRef.current;
      if (!pill) return;
      const rect = pill.getBoundingClientRect();
      const vw = window.innerWidth;
      const gutter = 16;
      const cardW = Math.min(336, vw - gutter * 2);
      const onRightHalf = rect.left + rect.width / 2 > vw / 2;
      const preferred = onRightHalf ? rect.right - cardW : rect.left;
      const left = Math.min(Math.max(preferred, gutter), vw - gutter - cardW);
      setPanelPos({ left: Math.round(left), origin: onRightHalf ? 'top right' : 'top left' });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onClick = (e) => {
      if (!e.target.closest('#menuPanel') && !e.target.closest('#menuToggle')) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const headerClass = ['site-header', scrolled ? 'is-scrolled' : '', onDark ? 'is-dark' : ''].filter(Boolean).join(' ');

  return (
    <>
      <header className={headerClass} id="siteHeader">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Nons Beauty, back to top">
            <span className="brand-mark" aria-hidden="true">NS</span>
            <span className="brand-word">Nons Beauty</span>
          </a>

          <div className="header-pill" ref={pillRef}>
            <button
              ref={toggleRef}
              className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
              id="menuToggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menuPanel"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="burger" aria-hidden="true"><span /><span /></span>
              <span className="menu-label" id="menuLabel">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
            <a className="pill-icon" href={WHATSAPP_URL} target="_blank" rel="noopener" aria-label="Chat with Nons Beauty on WhatsApp">
              <WhatsappIcon className="" />
            </a>
            <a className="pill-book" href="#book">Book now</a>
          </div>
        </div>
      </header>

      <div
        className="menu-panel"
        id="menuPanel"
        aria-hidden={!menuOpen}
        style={{ left: `${panelPos.left}px`, '--menu-origin': panelPos.origin }}
      >
        <nav className="menu-card" aria-label="Site menu">
          <div className="menu-group">
            <p className="menu-label-sm">Menu</p>
            <div className="menu-links">
              {MENU_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
              ))}
            </div>
          </div>
          <div className="menu-group">
            <p className="menu-label-sm">Visit</p>
            <p className="menu-text">Amersfoort, eZamokuhle<br />Mpumalanga, South Africa</p>
          </div>
          <div className="menu-group">
            <p className="menu-label-sm">Contact</p>
            <div className="menu-contact">
              <a href="tel:+27842931263">084 293 1263</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a>
              <a href="https://www.instagram.com/nons_beauty/" target="_blank" rel="noopener">@nons_beauty</a>
            </div>
          </div>
          <a className="btn menu-cta" href="#book" onClick={closeMenu}>
            Book now <ArrowUpRight />
          </a>
        </nav>
      </div>
    </>
  );
}
