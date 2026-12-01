import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import type { FavoriteType } from '@/types';

export function FavoriteButton({
  id,
  type,
  className,
}: {
  id: string;
  type: FavoriteType;
  className?: string;
}) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(id));
  const toggle = useFavoritesStore((s) => s.toggle);

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id, type);
      }}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      className={clsx(
        'grid place-items-center h-9 w-9 rounded-full glass transition-colors',
        isFavorite ? 'text-neon-pink' : 'text-white/60 hover:text-white',
        className
      )}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
      </svg>
    </motion.button>
  );
}
