import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/Button';
import { HeroCanvas } from './HeroCanvas';

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-eyebrow', { opacity: 0, y: 16, duration: 0.7, delay: 0.1 });
      gsap.from('.hero-title-line', {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.12,
        delay: 0.25,
        ease: 'power4.out',
      });
      gsap.from('.hero-sub', { opacity: 0, y: 20, duration: 0.8, delay: 0.8 });
      gsap.from('.hero-cta', { opacity: 0, y: 20, duration: 0.8, delay: 0.95 });
      gsap.from('.hero-scroll', { opacity: 0, duration: 1, delay: 1.3 });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden"
    >
      <HeroCanvas />
      <div className="absolute inset-0 bg-radial-glow" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-void" aria-hidden="true" />

      <div className="container-kv relative z-10 text-center">
        <span className="hero-eyebrow eyebrow">Digital K-pop Experience</span>
        <h1 className="mt-6 text-[13vw] leading-[0.95] md:text-[7.5rem] font-display font-semibold">
          <span className="hero-title-line block">ВСЕЛЕННАЯ</span>
          <span className="hero-title-line block text-gradient">K-POP</span>
        </h1>
        <p className="hero-sub mt-8 text-white/55 max-w-xl mx-auto text-base md:text-lg">
          Айдолы, группы и компании — в одном кинематографичном пространстве.
          Каждый экран создан, чтобы в нём хотелось остаться.
        </p>
        <div className="hero-cta mt-10 flex items-center justify-center gap-4">
          <Button to="/idols">Explore →</Button>
          <Button to="/about" variant="outline">
            О проекте
          </Button>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35">
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
