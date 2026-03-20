import { useElementReveal } from '../hooks/useScrollReveal';
import { LayoutGrid, Zap, CalendarRange, Tag, Compass, Sprout } from 'lucide-react';
import type { LucideIcon as LucideIconType } from 'lucide-react';

const features = [
  {
    Icon: LayoutGrid,
    title: 'Карточки с заданиями',
    desc: 'Каждый день - отдельная карточка с заданием. За каждое выполненное получайте очки',
  },
  {
    Icon: Zap,
    title: 'Игровые очки',
    desc: 'За каждое выполненное задание ты получаешь очки опыта (XP). Собери все 700+!',
  },
  {
    Icon: CalendarRange,
    title: '4 недели',
    desc: 'Четыре тематические недели, каждая со своей миссией и нарастающей сложностью.',
  },
  {
    Icon: Tag,
    title: '7 категорий',
    desc: 'Знакомство, учёба, навигация, социум, творчество, традиции и саморазвитие.',
  },
  {
    Icon: Compass,
    title: 'Реальная польза',
    desc: 'Задания помогают найти нужные места, познакомиться с людьми и освоиться в ТСПК.',
  },
  {
    Icon: Sprout,
    title: 'Рост каждый день',
    desc: 'Маленький шаг в день — большое изменение за месяц. Проверено наукой о привычках.',
  },
];

function FeatureCard({ Icon, title, desc, index }: { Icon: LucideIconType; title: string; desc: string; index: number }) {
  const ref = useElementReveal();

  return (
    <div
      ref={ref}
      className="scroll-reveal"
      style={{
        transitionDelay: `${index * 0.1}s`,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '28px 24px',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'var(--border-accent)';
        el.style.background = 'var(--bg-card-hover)';
        el.style.transform = 'translateY(-4px)';
        el.style.boxShadow = 'var(--shadow-card-hover)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'var(--border)';
        el.style.background = 'var(--bg-card)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = 'none';
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '12px',
        background: 'rgba(124,106,247,0.08)',
        border: '1px solid rgba(124,106,247,0.1)',
        marginBottom: '16px',
      }}>
        <Icon size={22} color="var(--accent-soft)" strokeWidth={1.5} />
      </div>
      <h3 style={{
        color: 'var(--text-primary)',
        fontSize: '1rem',
        fontWeight: 600,
        marginBottom: '10px',
      }}>
        {title}
      </h3>
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
        lineHeight: 1.65,
      }}>
        {desc}
      </p>
    </div>
  );
}

export default function About() {
  const ref = useElementReveal();

  return (
    <section id="about" style={{ background: 'var(--bg-secondary)', padding: '100px 0', width: '100%' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <div ref={ref} className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.65rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 14px',
              borderRadius: '100px',
              fontWeight: 600,
              background: 'rgba(201,169,110,0.1)',
              color: 'var(--gold)',
              border: '1px solid rgba(201,169,110,0.2)',
              marginBottom: '20px',
            }}
          >
            Как это работает
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '16px',
          }}>
            Адаптация через{' '}
            <span className="gradient-text">игру</span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            fontSize: '1.05rem',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            Первые 30 дней в колледже — самые важные. Наш челлендж превращает этот период в увлекательное приключение.
          </p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px',
        }}>
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} />
          ))}
        </div>

        {/* XP Scale */}
        <div
          className="scroll-reveal"
          style={{
            marginTop: '64px',
            borderRadius: '24px',
            padding: '40px 36px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s',
          }}
          ref={(el) => {
            if (!el) return;
            const observer = new IntersectionObserver(
              ([entry]) => {
                if (entry.isIntersecting) {
                  (el as HTMLElement).style.opacity = '1';
                  (el as HTMLElement).style.transform = 'translateY(0)';
                  observer.disconnect();
                }
              },
              { threshold: 0.2 }
            );
            observer.observe(el);
          }}
        >
          <h3 style={{
            color: 'var(--text-primary)',
            fontSize: '1.1rem',
            fontWeight: 600,
            textAlign: 'center',
            marginBottom: '28px',
          }}>
            Шкала уровней
          </h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
          }}>
            {[
              { range: '0–100', level: 'Новичок 🌱', color: 'var(--text-muted)' },
              { range: '101–250', level: 'Исследователь 🔍', color: 'var(--text-secondary)' },
              { range: '251–450', level: 'Студент 📚', color: 'var(--accent-soft)' },
              { range: '451–600', level: 'Энтузиаст ⚡', color: 'var(--gold)' },
              { range: '700+', level: 'Свой в ТСПК 🏆', color: '#e2c98a' },
            ].map(({ range, level, color }) => (
              <div
                key={range}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '14px 20px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border)',
                }}
              >
                <span style={{ color, fontSize: '0.9rem', fontWeight: 600 }}>{level}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{range} XP</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
