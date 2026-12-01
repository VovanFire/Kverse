import { Link } from 'react-router-dom';
import { GlowCard } from './GlowCard';
import { FavoriteButton } from './FavoriteButton';
import type { Idol } from '@/types';
import { getGroup, getCompany } from '@/lib/queries';

export function IdolCard({ idol }: { idol: Idol }) {
  const group = idol.groupId ? getGroup(idol.groupId) : null;
  const company = !group ? getCompany(idol.companyId) : null;

  return (
    <GlowCard gradient={idol.cover}>
      <Link to={`/idols/${idol.id}`} className="block">
        <div
          className={`relative aspect-[3/4] bg-gradient-to-br ${idol.cover} flex items-end p-5`}
        >
          <div className="absolute inset-0 bg-black/20" />
          <FavoriteButton
            id={idol.id}
            type="idol"
            className="absolute top-4 right-4"
          />
          <div className="relative z-10">
            <p className="text-2xl font-display font-semibold drop-shadow-neon">
              {idol.stageName}
            </p>
            {group && (
              <p className="text-sm text-white/80 mt-1">{group.name}</p>
            )}
            {company && (
              <p className="text-sm text-white/80 mt-1">Соло · {company.name}</p>
            )}
          </div>
        </div>
        <div className="p-4 flex flex-wrap gap-1.5">
          {idol.positions.map((p) => (
            <span
              key={p}
              className="text-[11px] uppercase tracking-wide px-2.5 py-1 rounded-full bg-white/5 text-white/60"
            >
              {p}
            </span>
          ))}
        </div>
      </Link>
    </GlowCard>
  );
}

