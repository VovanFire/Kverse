import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  className?: string;
  type?: 'button' | 'submit';
}

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2';

  const styles = {
    primary:
      'bg-neon-gradient text-black shadow-glow hover:shadow-[0_0_60px_-6px_rgba(139,92,246,0.75)] hover:scale-[1.03]',
    ghost: 'text-white/80 hover:text-white hover:bg-white/5',
    outline:
      'border border-white/15 text-white hover:border-white/40 hover:bg-white/5',
  };

  const cls = clsx(base, styles[variant], className);

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
