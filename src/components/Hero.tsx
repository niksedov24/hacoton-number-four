import { useEffect, useRef, useState } from 'react';


export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [typed, setTyped] = useState('');
  const fullText = '30 дней первокурсника';


  // Typewriter — печатает один раз, курсор мигает вечно
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        // курсор остаётся навсегда — не вызываем setShowCursor(false)
      }
    }, 65);
    return () => clearInterval(interval);
  }, []);

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Static dots for constellation
    const staticDots = Array.from({ length: 18 }, (_, i) => ({
      baseX: Math.random(),
      baseY: Math.random(),
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 0.4,
      color: i % 3 === 0 ? [201, 169, 110] : [124, 106, 247],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.006;

      // Flowing sine waves
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const alpha = 0.025 + i * 0.012;
        ctx.strokeStyle = `rgba(124, 106, 247, ${alpha})`;
        ctx.lineWidth = 1;

        for (let x = 0; x <= canvas.width; x += 3) {
          const y =
            canvas.height * 0.5 +
            Math.sin(x * 0.004 + time + i * 1.2) * (60 + i * 35) +
            Math.cos(x * 0.002 + time * 0.6 + i * 0.5) * 25;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Constellation dots
      const dots = staticDots.map((d) => ({
        x: canvas.width * d.baseX + Math.sin(time * d.speed + d.phase) * 18,
        y: canvas.height * d.baseY + Math.cos(time * d.speed * 0.7 + d.phase) * 14,
        color: d.color,
      }));

      // Connect nearby dots
      for (let a = 0; a < dots.length; a++) {
        for (let b = a + 1; b < dots.length; b++) {
          const dist = Math.hypot(dots[a].x - dots[b].x, dots[a].y - dots[b].y);
          if (dist < 200) {
            const op = 0.05 * (1 - dist / 200);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124, 106, 247, ${op})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(dots[a].x, dots[a].y);
            ctx.lineTo(dots[b].x, dots[b].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots
      dots.forEach((d) => {
        const [r, g, b] = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.35)`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        backgroundImage: `
          linear-gradient(var(--hero-grid-color) 1px, transparent 1px),
          linear-gradient(90deg, var(--hero-grid-color) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    >
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      {/* Glow orbs */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: '20%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,106,247,0.07) 0%, transparent 65%)',
          filter: 'blur(50px)',
          transform: 'translate(-50%, -50%)',
          animation: 'pulse-glow 5s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.06) 0%, transparent 65%)',
          filter: 'blur(50px)',
          transform: 'translate(50%, 50%)',
          animation: 'pulse-glow 5s ease-in-out 2s infinite',
          pointerEvents: 'none',
        }}
      />

      {/* CONTENT — fully centered */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '860px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            borderRadius: '100px',
            padding: '7px 18px',
            marginBottom: '36px',
            background: 'rgba(124,106,247,0.08)',
            border: '1px solid rgba(124,106,247,0.18)',
            animation: 'fadeIn 0.8s ease 0.1s both',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--accent)',
              boxShadow: '0 0 8px var(--accent)',
              flexShrink: 0,
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}
          />
          <span
            style={{
              color: 'var(--accent-soft)',
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            ТСПК · Адаптационный челлендж
          </span>
        </div>

        {/* Main heading */}
        <h1
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            marginBottom: '28px',
            letterSpacing: '-0.02em',
            animation: 'fadeInUp 0.8s ease 0.3s both',
          }}
        >
          <span
            style={{
              background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--accent-soft) 45%, var(--gold-soft) 100%)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradient-shift 5s ease infinite',
            }}
          >
            {typed}
          </span>
          <span
            style={{
              display: 'inline-block',
              width: '3px',
              height: '0.9em',
              background: 'var(--accent)',
              marginLeft: '5px',
              verticalAlign: 'middle',
              borderRadius: '2px',
              animation: 'cursor-pulse 1.1s ease-in-out infinite',
              boxShadow: '0 0 8px var(--accent)',
            }}
          />
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 2.2vw, 1.18rem)',
            lineHeight: 1.7,
            maxWidth: '560px',
            marginBottom: '52px',
            animation: 'fadeInUp 0.8s ease 0.55s both',
          }}
        >
          Твой игровой путеводитель по адаптации в колледже.{' '}
          <span style={{ color: 'var(--text-muted)' }}>
            Каждый день — новое задание, новое открытие, новые люди.
          </span>
        </p>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0',
            marginBottom: '52px',
            animation: 'fadeInUp 0.8s ease 0.75s both',
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '30', label: 'заданий' },
            { value: '4', label: 'недели' },
            { value: '700+', label: 'очков XP' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '0 36px',
                  borderRight: i < 2 ? '1px solid var(--border)' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                    fontWeight: 800,
                    lineHeight: 1,
                    marginBottom: '6px',
                    background: 'linear-gradient(135deg, var(--text-primary), var(--accent-soft))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.78rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            justifyContent: 'center',
            animation: 'fadeInUp 0.8s ease 0.95s both',
          }}
        >
          <a
            href="#challenges"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '15px 34px',
              borderRadius: '100px',
              background: 'var(--accent)',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.02em',
              transition: 'all 0.3s ease',
              boxShadow: '0 0 0 0 rgba(124,106,247,0)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(124,106,247,0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 0 0 0 rgba(124,106,247,0)';
            }}
          >
            Начать челлендж
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <a
            href="#about"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '15px 34px',
              borderRadius: '100px',
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              fontWeight: 500,
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-accent)';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.color = 'var(--text-secondary)';
            }}
          >
            Как это работает
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '36px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          animation: 'fadeIn 1s ease 2.5s both',
        }}
      >
        <span
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.65rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          Прокрути вниз
        </span>
        <div
          style={{
            width: '1px',
            height: '48px',
            background: 'linear-gradient(to bottom, rgba(124,106,247,0.6), transparent)',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}
        />
      </div>
    </section>
  );
}
