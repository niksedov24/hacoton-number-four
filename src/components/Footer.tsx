export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      position: 'relative',
      zIndex: 1,
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
    }}>
      {/* Main footer content */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '64px 40px 48px 40px' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '48px',
          justifyContent: 'space-between',
          marginBottom: '48px',
        }}>
          {/* Brand block */}
          <div style={{ maxWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
              <div style={{
                width: '42px',
                height: '42px',
                minWidth: '42px',
                borderRadius: '12px',
                background: 'rgba(124,106,247,0.1)',
                border: '1px solid rgba(124,106,247,0.2)',
                color: 'var(--accent-soft)',
                fontSize: '0.9rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                30
              </div>
              <div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.95rem', fontWeight: 600, marginBottom: '3px' }}>
                  30 дней первокурсника
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
                  ТСПК · Адаптационный челлендж
                </div>
              </div>
            </div>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.82rem',
              lineHeight: 1.65,
            }}>
              Игровой инструмент для мягкой адаптации первокурсников Тольяттинского социально-педагогического колледжа.
            </p>
          </div>

          {/* Links columns */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px' }}>
            {/* Sections column */}
            <div>
              <h4 style={{
                color: 'var(--text-muted)',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '18px',
              }}>
                Разделы
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { href: '#about', label: 'Как это работает' },
                  { href: '#challenges', label: 'Задания' },
                  { href: '#tips', label: 'Навигация' },
                ].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {/* College column */}
            <div>
              <h4 style={{
                color: 'var(--text-muted)',
                fontSize: '0.65rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '18px',
              }}>
                Колледж
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Сайт ТСПК', href: 'https://tspk63.ru', external: true },
                  { label: 'ВКонтакте', href: 'https://vk.com/tspk63', external: true },
                  { label: 'Тольятти', href: '#', external: false },
                ].map(({ href, label, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    {label}
                    {external && <span style={{ fontSize: '0.6rem', opacity: 0.5 }}>↗</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'var(--border)', marginBottom: '28px' }} />

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', lineHeight: 1.6 }}>
            © {year} ТСПК — Тольяттинский социально-педагогический колледж.
            <br />
            Материалы предназначены для адаптации студентов.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--accent)',
              boxShadow: '0 0 10px var(--accent), 0 0 20px rgba(124,106,247,0.4)',
            }} />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              Твой прогресс сохраняется автоматически
            </span>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div style={{
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--accent), var(--gold), transparent)',
        opacity: 0.4,
      }} />
    </footer>
  );
}
