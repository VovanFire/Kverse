import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  gradient?: string; // tailwind gradient "from-x to-y"
}

/**
 * Карточка с 3D-наклоном под курсор, свечением по краю и лёгким
 * параллаксом внутреннего контента — сигнатурный hover-эффект каталога.
 */
export function GlowCard({ children, className, gradient }: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    el.style.setProperty('--rx', `${rotateX}deg`);
    el.style.setProperty('--ry', `${rotateY}deg`);
    el.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    el.style.setProperty('--my', `${(y / rect.height) * 100}%`);
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        'group relative rounded-2xl overflow-hidden glass transition-shadow duration-300',
        '[transform:perspective(900px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))]',
        'hover:shadow-glow',
        className
      )}
      style={{ transition: 'transform 0.15s ease-out, box-shadow 0.3s ease' }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(280px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.12), transparent 60%)',
        }}
      />
      {gradient && (
        <div
          className={clsx(
            'absolute -inset-1 -z-10 opacity-0 group-hover:opacity-60 blur-2xl transition-opacity duration-500 bg-gradient-to-br',
            gradient
          )}
        />
      )}
      {children}
    </motion.div>
  );
}
