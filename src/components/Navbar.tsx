import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { href: '#about', label: 'О челлендже' },
    { href: '#challenges', label: 'Задания' },
    { href: '#tips', label: 'Навигация' },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--nav-border)' : '1px solid transparent',
        transition: 'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 32px',
          height: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px' }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--accent-muted), rgba(201,169,110,0.1))',
              border: '1px solid var(--border-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="3" fill="var(--accent-soft)" opacity="0.9" />
              <circle cx="9" cy="9" r="7" stroke="var(--accent-soft)" strokeWidth="1" opacity="0.3" fill="none" />
              <circle cx="9" cy="2" r="1.5" fill="var(--gold)" opacity="0.7" />
              <circle cx="16" cy="9" r="1" fill="var(--accent-soft)" opacity="0.5" />
              <circle cx="2" cy="9" r="1" fill="var(--accent-soft)" opacity="0.5" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.2, letterSpacing: '0.01em' }}>
              ТСПК
            </span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              30 дней первокурсника
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="nav-desktop">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.875rem',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                fontWeight: 400,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              {label}
            </a>
          ))}

          <a
            href="#challenges"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 20px',
              borderRadius: '100px',
              background: 'var(--accent-muted)',
              border: '1px solid var(--border-accent)',
              color: 'var(--accent-soft)',
              fontSize: '0.82rem',
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isDark ? 'rgba(124,106,247,0.22)' : 'rgba(98,85,212,0.2)';
              e.currentTarget.style.borderColor = 'var(--accent)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--accent-muted)';
              e.currentTarget.style.borderColor = 'var(--border-accent)';
            }}
          >
            <span>Начать</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile right: toggle + burger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="nav-mobile-btn">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: '22px',
                  height: '1.5px',
                  background: 'var(--text-secondary)',
                  borderRadius: '2px',
                  transform: menuOpen
                    ? i === 0 ? 'translateY(6.5px) rotate(45deg)' : i === 2 ? 'translateY(-6.5px) rotate(-45deg)' : 'scaleX(0)'
                    : 'none',
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'var(--mobile-menu-bg)',
            backdropFilter: 'blur(24px)',
            borderBottom: '1px solid var(--nav-border)',
            padding: '16px 32px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            animation: 'fadeInUp 0.2s ease',
          }}
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1rem',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="#challenges"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: '12px',
              padding: '14px',
              borderRadius: '12px',
              background: 'var(--accent-muted)',
              border: '1px solid var(--border-accent)',
              color: 'var(--accent-soft)',
              fontSize: '0.9rem',
              fontWeight: 600,
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            Начать челлендж →
          </a>
        </div>
      )}
    </nav>
  );
}
