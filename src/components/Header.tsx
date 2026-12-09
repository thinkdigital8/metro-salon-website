import { useEffect, useRef, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { brand } from '@/data/content';

const NAV_LINKS = [
  { label: 'Our Story', href: '/our-story' },
  { label: 'Services', href: '/services' },
  { label: 'Menu', href: '/menu' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Partners', href: '/partners' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Visit Us', href: '/visit' },
];

interface Props {
  interior?: boolean;
}

export default function Header({ interior = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 160 && y > lastY.current && !menuOpen);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const solid = scrolled || interior;

  return (
    <>
      <header
        className={`site-header ${solid ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`}
        data-scrolled={solid}
      >
        <div className="site-header__inner container">
          <a href="/" className="brand-mark" aria-label={`${brand.name} — home`}>
            <img src="/images/logo.png" alt={brand.name} width={140} height={112} className="brand-mark__logo" />
          </a>

          <nav className="nav-desktop" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href={brand.phoneHref} className="header-call" aria-label={`Call ${brand.name}`}>
              <Phone size={16} strokeWidth={1.5} />
            </a>
            <a href={brand.whatsappHref} className="btn btn-solid header-cta" target="_blank" rel="noreferrer">
              Book Appointment
            </a>
            <button
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{ transitionDelay: `${i * 0.05 + 0.1}s` }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__footer">
          <a href={brand.whatsappHref} className="btn btn-solid" target="_blank" rel="noreferrer">
            Book Appointment
          </a>
          <a href={brand.phoneHref} className="mobile-menu__phone">
            {brand.phone}
          </a>
        </div>
      </div>

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding-block: 1.4rem;
          transition: transform var(--dur-med) var(--ease-luxury), background var(--dur-fast) var(--ease-luxury), padding var(--dur-fast) var(--ease-luxury);
          color: var(--color-ivory);
        }
        .site-header.is-scrolled {
          padding-block: 0.85rem;
          background: rgba(17, 17, 17, 0.82);
          backdrop-filter: blur(14px) saturate(140%);
          box-shadow: 0 1px 0 rgba(245,241,233,0.08);
        }
        .site-header.is-hidden { transform: translateY(-100%); }

        .site-header__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .brand-mark { display: flex; align-items: center; }
        .brand-mark__logo {
          height: 2.75rem;
          width: auto;
          filter: brightness(0) invert(1);
          transition: opacity var(--dur-fast) var(--ease-luxury);
        }
        .site-header:not(.is-scrolled) .brand-mark__logo { opacity: 0.96; }

        .nav-desktop { display: none; gap: 2.1rem; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase; }
        .nav-desktop a { position: relative; padding-bottom: 0.3rem; opacity: 0.88; transition: opacity var(--dur-fast) var(--ease-luxury); }
        .nav-desktop a::after {
          content: '';
          position: absolute; left: 0; right: 100%; bottom: 0; height: 1px; background: var(--color-gold);
          transition: right var(--dur-med) var(--ease-luxury);
        }
        .nav-desktop a:hover { opacity: 1; }
        .nav-desktop a:hover::after { right: 0; }

        .header-actions { display: flex; align-items: center; gap: 1rem; }
        .header-call {
          display: none;
          width: 2.4rem; height: 2.4rem; border: 1px solid rgba(245,241,233,0.35);
          align-items: center; justify-content: center; border-radius: 50%;
        }
        .header-cta { display: none; }
        .menu-toggle {
          background: none; border: none; color: inherit; padding: 0.25rem; display: flex;
        }

        @media (min-width: 1024px) {
          .nav-desktop { display: flex; }
          .header-call { display: flex; }
          .header-cta { display: inline-flex; }
          .menu-toggle { display: none; }
        }

        .mobile-menu {
          position: fixed; inset: 0; z-index: 99;
          background: var(--color-obsidian);
          color: var(--color-ivory);
          display: flex; flex-direction: column; justify-content: center;
          padding: 2rem clamp(1.5rem, 8vw, 4rem);
          opacity: 0; visibility: hidden;
          transition: opacity var(--dur-med) var(--ease-luxury);
        }
        .mobile-menu.is-open { opacity: 1; visibility: visible; }
        .mobile-menu__nav { display: flex; flex-direction: column; gap: 1.1rem; }
        .mobile-menu__nav a {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 9vw, 2.6rem);
          text-transform: uppercase;
          opacity: 0;
          transform: translateY(14px);
          transition: opacity var(--dur-med) var(--ease-luxury), transform var(--dur-med) var(--ease-luxury);
        }
        .mobile-menu.is-open .mobile-menu__nav a { opacity: 1; transform: translateY(0); }
        .mobile-menu__footer { margin-top: 3rem; display: flex; flex-direction: column; gap: 1.25rem; align-items: flex-start; }
        .mobile-menu__phone { font-size: 0.95rem; letter-spacing: 0.05em; color: var(--color-gold); }
      `}</style>
    </>
  );
}
