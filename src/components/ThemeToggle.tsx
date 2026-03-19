import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={isDark ? 'Светлая тема' : 'Тёмная тема'}
      style={{
        position: 'relative',
        width: '48px',
        height: '26px',
        borderRadius: '100px',
        border: '1px solid var(--border-accent)',
        background: 'transparent',
        cursor: 'pointer',
        padding: 0,
        flexShrink: 0,
        outline: 'none',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '4px',
          left: isDark ? '4px' : '22px',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          background: isDark
            ? 'linear-gradient(135deg, #7c6af7, #9b8eff)'
            : 'linear-gradient(135deg, #c9a96e, #e0bf80)',
          boxShadow: isDark
            ? '0 1px 4px rgba(124,106,247,0.5)'
            : '0 1px 4px rgba(201,169,110,0.5)',
          transition: 'left 0.25s cubic-bezier(0.34,1.56,0.64,1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '10px',
        }}
      >
        {isDark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}
