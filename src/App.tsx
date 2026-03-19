import { useEffect, type ReactNode } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ChallengesSection from './components/ChallengesSection';
import Tips from './components/Tips';
import Footer from './components/Footer';
import FloatingOrb from './components/FloatingOrb';
import { useScrollReveal } from './hooks/useScrollReveal';
import { ThemeProvider } from './context/ThemeContext';

function ScrollRevealWrapper({ children }: { children: ReactNode }) {
  const ref = useScrollReveal();
  return <div ref={ref}>{children}</div>;
}

function AppInner() {
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = (anchor as HTMLAnchorElement).getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }, []);

  return (
    <div style={{ minHeight: '100vh', width: '100%', overflowX: 'hidden', position: 'relative' }}>

      {/* Noise texture */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
          pointerEvents: 'none',
          zIndex: 999,
          opacity: 'var(--noise-opacity)' as any,
        }}
      />

      <FloatingOrb />
      <Navbar />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />

        <ScrollRevealWrapper>
          <About />
        </ScrollRevealWrapper>

        <ChallengesSection />

        <ScrollRevealWrapper>
          <Tips />
        </ScrollRevealWrapper>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
