import { GlowCard } from './GlowCard';
import type { NewsItem } from '@/types';
import { formatDate } from '@/lib/queries';

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <GlowCard gradient={item.cover}>
      <div className={`aspect-[16/10] bg-gradient-to-br ${item.cover} relative`}>
        <span className="absolute top-4 left-4 text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm">
          {item.category}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs text-white/40 mb-2">{formatDate(item.date)}</p>
        <h3 className="font-display text-lg font-medium leading-snug">
          {item.title}
        </h3>
        <p className="text-sm text-white/50 mt-2 line-clamp-2">{item.excerpt}</p>
      </div>
    </GlowCard>
  );
}
