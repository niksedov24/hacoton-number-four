import { useState, useMemo, useEffect } from 'react';
import { challenges, weekTitles, weekDescriptions, categoryColors } from '../data/challenges';
import type { Category } from '../data/challenges';
import ChallengeCard from './ChallengeCard';
import ProgressRing from './ProgressRing';
import { CheckCircle2, Search } from 'lucide-react';

const ALL_CATEGORIES = ['все', 'знакомство', 'навигация', 'учёба', 'социум', 'саморазвитие', 'творчество', 'традиции'] as const;

const STORAGE_KEY = 'tspk_completed';

export default function ChallengesSection() {
  const [completed, setCompleted] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [filterCategory, setFilterCategory] = useState<string>('все');
  const [activeWeek, setActiveWeek] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  }, [completed]);

  const handleToggle = (day: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  const totalXp = useMemo(() => {
    return challenges
      .filter((c) => completed.has(c.day))
      .reduce((sum, c) => sum + c.xp, 0);
  }, [completed]);

  const totalPossibleXp = useMemo(() => challenges.reduce((s, c) => s + c.xp, 0), []);

  const filteredByCategory = useMemo(() => {
    if (filterCategory === 'все') return challenges;
    return challenges.filter((c) => c.category === filterCategory);
  }, [filterCategory]);

  const displayedChallenges = useMemo(() => {
    if (activeWeek === null) return filteredByCategory;
    return filteredByCategory.filter((c) => c.week === activeWeek);
  }, [filteredByCategory, activeWeek]);

  const weeks = [1, 2, 3, 4];

  const completedCount = completed.size;
  const progressPercent = Math.round((completedCount / 30) * 100);

  const currentLevel = totalXp >= 700 ? 'Свой в ТСПК'
    : totalXp >= 451 ? 'Энтузиаст'
      : totalXp >= 251 ? 'Студент'
        : totalXp >= 101 ? 'Исследователь'
          : 'Новичок';

  return (
    <section id="challenges" style={{ background: 'var(--bg-primary)', padding: '100px 0', width: '100%' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px' }}>

        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{
            display: 'inline-block',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '4px 14px',
            borderRadius: '100px',
            fontWeight: 600,
            background: 'rgba(124,106,247,0.1)',
            color: 'var(--accent-soft)',
            border: '1px solid rgba(124,106,247,0.2)',
            marginBottom: '20px',
          }}>
            Задания
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '14px',
          }}>
            Твои задания
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
            Выполняй задания по одному — каждое новое открывается после предыдущего.
          </p>
        </div>

        {/* Progress dashboard */}
        <div style={{
          borderRadius: '24px',
          padding: '28px 32px',
          marginBottom: '36px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
        }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
            <ProgressRing value={progressPercent} size={80} strokeWidth={5} />
            <div style={{ flex: 1, minWidth: '160px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '10px', marginBottom: '10px' }}>
                <span style={{
                  fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                }}>
                  {completedCount}/30
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', paddingBottom: '3px' }}>
                  заданий выполнено
                </span>
              </div>
              <div style={{
                width: '100%',
                borderRadius: '100px',
                height: '5px',
                background: 'var(--bg-secondary)',
                marginBottom: '8px',
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${progressPercent}%`,
                  background: 'linear-gradient(90deg, var(--accent), var(--accent-soft))',
                  transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                  borderRadius: '100px',
                }} />
              </div>
              <span style={{
                color: totalXp >= 700 ? 'var(--gold)' : 'var(--accent-soft)',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}>
                {currentLevel}
              </span>
            </div>
            <div style={{
              borderRadius: '16px',
              padding: '16px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(124,106,247,0.08)',
              border: '1px solid rgba(124,106,247,0.12)',
            }}>
              <span style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                background: 'linear-gradient(135deg, var(--accent-soft), var(--gold))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                {totalXp}
              </span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                из {totalPossibleXp} XP
              </span>
            </div>
          </div>
        </div>

        {/* Lock hint */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '12px 18px', borderRadius: '12px', marginBottom: '28px',
          background: 'rgba(124,106,247,0.06)',
          border: '1px solid rgba(124,106,247,0.15)',
        }}>
          <span style={{ flexShrink: 0, display: 'flex' }}>
            🔒
          </span>
          <p style={{
            color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.5, margin: 0,
          }}>
            <strong style={{ color: 'var(--text-primary)' }}>Система прогресса:</strong>{' '}
            каждое следующее задание открывается только после выполнения предыдущего.
            Нажми кнопку <strong style={{ color: 'var(--accent-soft)' }}>«Готово»</strong> на обороте карточки, чтобы двигаться дальше.
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '40px', alignItems: 'center' }}>
          {/* Week filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Неделя:
            </span>
            {[null, ...weeks].map((w) => (
              <button
                key={w ?? 'all'}
                onClick={() => setActiveWeek(w)}
                style={{
                  padding: '5px 14px',
                  borderRadius: '100px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  background: activeWeek === w ? 'var(--accent)' : 'var(--bg-card)',
                  color: activeWeek === w ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${activeWeek === w ? 'var(--accent)' : 'var(--border)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {w === null ? 'Все' : `${w}`}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Категория:
            </span>
            {ALL_CATEGORIES.map((cat) => {
              const color = cat === 'все' ? 'var(--accent-soft)' : categoryColors[cat as Category];
              const isActive = filterCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '100px',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    textTransform: 'capitalize',
                    background: isActive ? (cat === 'все' ? 'rgba(124,106,247,0.15)' : `${color}20`) : 'var(--bg-card)',
                    color: isActive ? color : 'var(--text-muted)',
                    border: `1px solid ${isActive ? color + '50' : 'var(--border)'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Week groups */}
        {weeks
          .filter((w) => activeWeek === null || activeWeek === w)
          .map((week) => {
            const weekChallenges = displayedChallenges.filter((c) => c.week === week);
            if (weekChallenges.length === 0) return null;
            const weekCompleted = weekChallenges.filter((c) => completed.has(c.day)).length;

            return (
              <div key={week} style={{ marginBottom: '64px' }}>
                {/* Week header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    minWidth: '42px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    fontWeight: 700,
                    background: 'rgba(124,106,247,0.1)',
                    border: '1px solid rgba(124,106,247,0.2)',
                    color: 'var(--accent-soft)',
                    fontSize: '0.88rem',
                  }}>
                    {week}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{
                      color: 'var(--text-primary)',
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      marginBottom: '3px',
                    }}>
                      Неделя {week}: {weekTitles[week]}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                      {weekDescriptions[week]} · {weekCompleted}/{weekChallenges.length} выполнено
                    </p>
                  </div>
                  <div style={{
                    padding: '5px 14px',
                    borderRadius: '100px',
                    background: weekCompleted === weekChallenges.length ? 'rgba(124,106,247,0.15)' : 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    fontSize: '0.72rem',
                    color: weekCompleted === weekChallenges.length ? 'var(--accent-soft)' : 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                  }}>
                    {weekCompleted === weekChallenges.length
                      ? <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><CheckCircle2 size={13} strokeWidth={2} />Завершена</span>
                      : `${weekCompleted}/${weekChallenges.length}`}
                  </div>
                </div>

                {/* Cards grid */}
                <div className="cards-grid">
                  {weekChallenges.map((challenge, i) => {
                    const isLocked = challenge.day > 1 && !completed.has(challenge.day - 1);
                    return (
                      <ChallengeCard
                        key={challenge.day}
                        challenge={challenge}
                        isCompleted={completed.has(challenge.day)}
                        isLocked={isLocked}
                        onToggle={handleToggle}
                        index={i}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}

        {/* Empty state */}
        {displayedChallenges.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <Search size={40} color="var(--text-muted)" strokeWidth={1.2} />
            <p style={{ color: 'var(--text-secondary)', marginTop: '16px' }}>
              Нет заданий по выбранным фильтрам
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
