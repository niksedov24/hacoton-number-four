import { useElementReveal } from '../hooks/useScrollReveal';
import {
  Building2, Users, HeartPulse, BookMarked, Award, UtensilsCrossed, Zap
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const contacts: { Icon: LucideIcon; title: string; desc: string; info: string; color: string }[] = [
  {
    Icon: Building2,
    title: 'Деканат / Учебная часть',
    desc: 'Вопросы по расписанию, переводам, академическим делам',
    info: 'Корпус 1, каб. 101',
    color: '#7c6af7',
  },
  {
    Icon: Users,
    title: 'Куратор группы',
    desc: 'Первый человек, к которому обращаешься по любым вопросам',
    info: 'Узнай у старосты',
    color: '#c9a96e',
  },
  {
    Icon: HeartPulse,
    title: 'Медицинский пункт',
    desc: 'Здоровье, справки, освобождение от физкультуры',
    info: 'Корпус 1, 1 этаж',
    color: '#7fbf7f',
  },
  {
    Icon: BookMarked,
    title: 'Библиотека',
    desc: 'Учебники, художественная литература, читальный зал',
    info: 'Корпус 2, 2 этаж',
    color: '#6a9fd8',
  },
  {
    Icon: Award,
    title: 'Студенческий совет',
    desc: 'Мероприятия, события, помощь в адаптации',
    info: 'Спроси на входе',
    color: '#d4856a',
  },
  {
    Icon: UtensilsCrossed,
    title: 'Столовая',
    desc: 'Горячее питание, буфет, студенческие цены',
    info: 'Корпус 1, цоколь',
    color: '#bf7fbf',
  },
];

const lifehacks = [
  'Сохрани номер куратора в первый же день — это сэкономит тебе нервы',
  'Установи приложение для расписания или сфотографируй стенд',
  'Записывай имена преподавателей в первую же лекцию',
  'Студенческий билет открывает скидки в 20+ местах Тольятти',
  'В группе ВКонтакте ТСПК всегда актуальная информация',
  'Не бойся задавать вопросы — здесь нет глупых вопросов',
  'Сделай заметку с адресом колледжа для такси и навигатора',
  'Познакомься со старостой в первый день — он знает всё',
];

function ContactCard({
  Icon, title, desc, info, color, index,
}: { Icon: LucideIcon; title: string; desc: string; info: string; color: string; index: number }) {
  const ref = useElementReveal();

  return (
    <div
      ref={ref}
      className="scroll-reveal"
      style={{
        transitionDelay: `${index * 0.08}s`,
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '22px 20px',
        display: 'flex',
        gap: '16px',
        alignItems: 'flex-start',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = `${color}40`;
        el.style.transform = 'translateY(-3px)';
        el.style.boxShadow = `0 12px 32px rgba(0,0,0,0.3), 0 0 20px ${color}10`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = 'var(--border)';
        el.style.transform = 'translateY(0)';
        el.style.boxShadow = 'none';
      }}
    >
      <div style={{
        width: '46px',
        height: '46px',
        minWidth: '46px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '12px',
        background: `${color}15`,
        border: `1px solid ${color}25`,
        flexShrink: 0,
      }}>
        <Icon size={20} color={color} strokeWidth={1.5} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h4 style={{
          color: 'var(--text-primary)',
          fontSize: '0.92rem',
          fontWeight: 600,
          marginBottom: '6px',
        }}>
          {title}
        </h4>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.8rem',
          lineHeight: 1.55,
          marginBottom: '10px',
        }}>
          {desc}
        </p>
        <span style={{
          display: 'inline-block',
          background: `${color}15`,
          color,
          fontSize: '0.65rem',
          fontWeight: 600,
          letterSpacing: '0.05em',
          padding: '3px 10px',
          borderRadius: '100px',
        }}>
          {info}
        </span>
      </div>
    </div>
  );
}

export default function Tips() {
  const headerRef = useElementReveal();
  const hackRef = useElementReveal();

  return (
    <section id="tips" style={{ background: 'var(--bg-secondary)', padding: '100px 0', width: '100%' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <div ref={headerRef} className="scroll-reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{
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
          }}>
            Навигация
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '14px',
          }}>
            Куда обращаться
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            maxWidth: '480px',
            margin: '0 auto',
            lineHeight: 1.65,
          }}>
            Сохрани эту страницу — она поможет в первые дни в ТСПК.
          </p>
        </div>

        {/* Contact cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '16px',
          marginBottom: '60px',
        }}>
          {contacts.map((c, i) => (
            <ContactCard key={c.title} {...c} index={i} />
          ))}
        </div>

        {/* Lifehacks block */}
        <div
          ref={hackRef}
          className="scroll-reveal"
          style={{
            borderRadius: '24px',
            padding: '40px 36px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
          }}
        >
          <h3 style={{
            color: 'var(--text-primary)',
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <Zap size={18} color="var(--gold)" strokeWidth={1.5} />
            Лайфхаки первокурсника
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '12px',
          }}>
            {lifehacks.map((hack, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  borderRadius: '12px',
                  padding: '14px 16px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border)',
                }}
              >
                <span style={{
                  flexShrink: 0,
                  width: '22px',
                  height: '22px',
                  minWidth: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: 'rgba(124,106,247,0.15)',
                  color: 'var(--accent-soft)',
                  marginTop: '1px',
                }}>
                  {i + 1}
                </span>
                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.84rem',
                  lineHeight: 1.55,
                }}>
                  {hack}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
