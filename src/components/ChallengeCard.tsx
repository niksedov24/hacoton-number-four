import { useState, useRef } from 'react';
import * as Icons from 'lucide-react';
import type { Challenge } from '../data/challenges';
import { categoryColors, categoryBg } from '../data/challenges';

interface Props {
  challenge: Challenge;
  isCompleted: boolean;
  isLocked: boolean;
  onToggle: (day: number) => void;
  index: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const IconMap = Icons as unknown as Record<string, React.ComponentType<any>>;

function LucideIcon({ name, size = 20, color }: { name: string; size?: number; color?: string }) {
  const Icon = IconMap[name] ?? IconMap['Star'];
  return <Icon size={size} color={color} strokeWidth={1.5} />;
}

export default function ChallengeCard({ challenge, isCompleted, isLocked, onToggle, index }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [shaking, setShaking] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const catColor = categoryColors[challenge.category];
  const catBg = categoryBg[challenge.category];

  /* ── Tilt: uses CSS custom props, never touches transform directly ── */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768 || isLocked) return;
    const el = outerRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
      el.style.setProperty('--tilt-active', '1');
    });
  };

  const handleMouseLeave = () => {
    cancelAnimationFrame(rafRef.current);
    const el = outerRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-active', '0');
  };

  const handleFlip = () => {
    if (isLocked) {
      // shake animation on locked card
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }
    setIsFlipped(f => !f);
  };

  const handleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLocked) return;
    onToggle(challenge.day);
    if (!isCompleted) createConfetti(e.clientX, e.clientY);
  };

  const createConfetti = (x: number, y: number) => {
    const colors = ['#7c6af7', '#c9a96e', '#a594ff', '#e2c98a', '#fff'];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position:fixed;left:${x}px;top:${y}px;
        width:${Math.random() * 8 + 4}px;height:${Math.random() * 8 + 4}px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events:none;z-index:9999;
        transform:translate(-50%,-50%);
      `;
      const angle = Math.random() * Math.PI * 2;
      const vel = Math.random() * 80 + 40;
      document.body.appendChild(el);
      el.animate([
        { transform: `translate(-50%,-50%) translate(0,0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(-50%,-50%) translate(${Math.cos(angle) * vel}px,${Math.sin(angle) * vel + 80}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ], { duration: Math.random() * 700 + 600, easing: 'cubic-bezier(0.25,0.46,0.45,0.94)' }).onfinish = () => el.remove();
    }
  };

  /* ── LOCKED CARD ── */
  if (isLocked) {
    return (
      <div
        className={`card-reveal-wrapper${shaking ? ' card-shake' : ''}`}
        style={{ animationDelay: `${index * 0.04}s` }}
      >
        <div
          ref={outerRef}
          className="challenge-card-outer challenge-card-locked"
          style={{ '--cat-color': catColor } as React.CSSProperties}
          onClick={handleFlip}
        >
          <div className="challenge-card-inner">
            <div
            className="card-face-abs card-face-front-abs"
            style={{
              background: 'var(--bg-card)',
              cursor: 'not-allowed',
            }}
            >
              <div style={{
                display: 'flex', flexDirection: 'column', height: '100%',
                padding: '18px 18px 14px 18px', boxSizing: 'border-box',
                alignItems: 'center', justifyContent: 'center', gap: '14px',
              }}>
                {/* Lock icon with pulsing ring */}
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="lock-ring" style={{ borderColor: catColor + '30' }} />
                  <div style={{
                    width: '52px', height: '52px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: '14px',
                    background: 'var(--bg-secondary)',
                    border: `1.5px solid var(--border-visible)`,
                  }}>
                    <LucideIcon name="Lock" size={22} color="var(--text-muted)" />
                  </div>
                </div>

                {/* Day badge */}
                <div style={{ textAlign: 'center' }}>
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.12em',
                    textTransform: 'uppercase', color: 'var(--text-muted)',
                    marginBottom: '6px',
                    padding: '2px 10px', borderRadius: '100px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-visible)',
                  }}>
                    День {challenge.day}
                  </span>
                  <p style={{
                    color: 'var(--text-muted)',
                    fontSize: 'clamp(0.7rem, 1.4vw, 0.8rem)',
                    lineHeight: 1.5, margin: '6px 0 0 0',
                    textAlign: 'center',
                  }}>
                    Выполни предыдущее<br />задание, чтобы открыть
                  </p>
                </div>

                {/* Bottom: xp hint */}
                <div style={{
                  marginTop: 'auto',
                  paddingTop: '10px',
                  borderTop: '1px solid var(--border-visible)',
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                }}>
                  <span style={{
                    display: 'flex', alignItems: 'center', gap: '5px',
                    color: 'var(--text-muted)', fontSize: '0.6rem', letterSpacing: '0.06em',
                  }}>
                    <LucideIcon name="Zap" size={10} color="var(--text-muted)" />
                    +{challenge.xp} XP за выполнение
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── UNLOCKED CARD ── */
  return (
    <div
      className="card-reveal-wrapper"
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <div
        ref={outerRef}
        className="challenge-card-outer"
        style={{ '--cat-color': catColor } as React.CSSProperties}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleFlip}
      >
        <div className={`challenge-card-inner${isFlipped ? ' is-flipped' : ''}`}>

          {/* ══════ FRONT FACE ══════ */}
          <div
            className="card-face-abs card-face-front-abs"
            style={{
              background: isCompleted
                ? `linear-gradient(145deg, ${catColor}18, var(--bg-card))`
                : 'var(--bg-card)',
            }}
          >
            <div style={{
              display: 'flex', flexDirection: 'column', height: '100%',
              padding: '18px 18px 14px 18px', boxSizing: 'border-box',
            }}>

              {/* Row 1: day + category + xp */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: '12px', flexWrap: 'wrap', gap: '6px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em',
                    textTransform: 'uppercase', color: catColor, opacity: 0.9, whiteSpace: 'nowrap',
                  }}>
                    День {challenge.day}
                  </span>
                  <span style={{
                    fontSize: '0.6rem', letterSpacing: '0.07em', textTransform: 'uppercase',
                    padding: '2px 8px', borderRadius: '100px', fontWeight: 600,
                    background: catBg, color: catColor, border: `1px solid ${catColor}28`, whiteSpace: 'nowrap',
                  }}>
                    {challenge.category}
                  </span>
                </div>
                <span style={{
                  fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 600,
                  letterSpacing: '0.06em', whiteSpace: 'nowrap',
                }}>
                  +{challenge.xp} XP
                </span>
              </div>

              {/* Row 2: icon + title */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '10px' }}>
                <div style={{
                  width: '40px', height: '40px', minWidth: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '11px', background: catBg, border: `1px solid ${catColor}28`, flexShrink: 0,
                }}>
                  <LucideIcon name={challenge.icon} size={18} color={catColor} />
                </div>
                <h3 style={{
                  color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)',
                  fontSize: 'clamp(0.82rem, 2vw, 0.95rem)', fontWeight: 600, lineHeight: 1.35,
                  marginTop: '3px',
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  textDecorationColor: catColor + '70',
                }}>
                  {challenge.title}
                </h3>
              </div>

              {/* Row 3: description */}
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: 'clamp(0.74rem, 1.5vw, 0.82rem)',
                lineHeight: 1.6, flex: 1,
              }}>
                {challenge.description}
              </p>

              {/* Row 4: bottom bar */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginTop: '12px', paddingTop: '10px', borderTop: '1px solid var(--border-visible)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <LucideIcon name="RotateCw" size={11} color="var(--text-muted)" />
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.6rem', letterSpacing: '0.04em' }}>
                    Перевернуть
                  </span>
                </div>
                <button
                  onClick={handleComplete}
                  title={isCompleted ? 'Снять отметку' : 'Отметить выполненным'}
                  style={{
                    width: '30px', height: '30px', minWidth: '30px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isCompleted ? catColor : 'var(--bg-secondary)',
                    border: `1.5px solid ${isCompleted ? catColor : 'var(--border-visible)'}`,
                    cursor: 'pointer', transition: 'all 0.25s ease', flexShrink: 0,
                  }}
                >
                  <LucideIcon
                    name={isCompleted ? 'Check' : 'Plus'}
                    size={13}
                    color={isCompleted ? '#fff' : 'var(--text-muted)'}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* ══════ BACK FACE ══════ */}
          <div
            className="card-face-abs card-face-back-abs"
            style={{
              background: `linear-gradient(145deg, ${catColor}14, var(--bg-card) 60%)`,
            }}
          >
            <div className="card-back-inner">

              {/* Back header */}
              <div className="card-back-header">
                <div style={{
                  width: '30px', height: '30px', minWidth: '30px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '8px', background: catBg, border: `1px solid ${catColor}28`, flexShrink: 0,
                }}>
                  <LucideIcon name={challenge.icon} size={15} color={catColor} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{
                    color: catColor, fontSize: 'clamp(0.64rem, 1.2cqi, 0.72rem)',
                    fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                    display: 'block',
                  }}>
                    Задание · День {challenge.day}
                  </span>
                  <span style={{
                    color: 'var(--text-muted)', fontSize: 'clamp(0.6rem, 1cqi, 0.66rem)',
                    letterSpacing: '0.06em',
                  }}>
                    {challenge.title}
                  </span>
                </div>
              </div>

              {/* Task box */}
              <div
                className="card-back-task"
                style={{ border: `1px solid ${catColor}22` }}
              >
                <div style={{
                  position: 'absolute', top: 0, right: 0, width: '36px', height: '36px',
                  background: `radial-gradient(circle at top right, ${catColor}20, transparent)`,
                  borderRadius: '0 10px 0 100%',
                  pointerEvents: 'none',
                }} />
                <p style={{
                  color: 'var(--text-primary)',
                  fontSize: 'clamp(0.75rem, 1.5cqi, 0.85rem)',
                  lineHeight: 1.6,
                  position: 'relative', zIndex: 1, margin: 0,
                  overflowWrap: 'break-word', wordBreak: 'break-word',
                }}>
                  {challenge.task}
                </p>
              </div>

              {/* Tip row */}
              <div className="card-back-tip">
                <div style={{ flexShrink: 0, marginTop: '2px' }}>
                  <LucideIcon name="Lightbulb" size={12} color="var(--gold)" />
                </div>
                <p style={{
                  color: 'var(--text-muted)',
                  fontSize: 'clamp(0.64rem, 1.2cqi, 0.72rem)',
                  lineHeight: 1.5, margin: 0,
                  overflowWrap: 'break-word', wordBreak: 'break-word',
                }}>
                  {challenge.tip}
                </p>
              </div>

              {/* Bottom: flip back + complete button */}
              <div className="card-back-footer">
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  color: 'var(--text-muted)', fontSize: '0.6rem', cursor: 'pointer',
                  flexShrink: 0,
                }}>
                  <LucideIcon name="RotateCcw" size={10} color="var(--text-muted)" />
                  Назад
                </span>
                <button
                  onClick={handleComplete}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '5px',
                    padding: '5px 12px', borderRadius: '100px',
                    background: isCompleted ? catColor : 'var(--bg-secondary)',
                    border: `1.5px solid ${isCompleted ? catColor : catColor + '50'}`,
                    color: isCompleted ? '#fff' : catColor,
                    fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.06em',
                    cursor: 'pointer', transition: 'all 0.25s ease', flexShrink: 0,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <LucideIcon
                    name={isCompleted ? 'Check' : 'CircleCheck'}
                    size={10}
                    color={isCompleted ? '#fff' : catColor}
                  />
                  {isCompleted ? 'Выполнено' : 'Готово'}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
