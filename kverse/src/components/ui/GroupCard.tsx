import { Link } from 'react-router-dom';
import { GlowCard } from './GlowCard';
import { FavoriteButton } from './FavoriteButton';
import type { Group } from '@/types';
import { getCompany } from '@/lib/queries';

export function GroupCard({ group }: { group: Group }) {
  const company = getCompany(group.companyId);

  return (
    <GlowCard gradient={group.cover}>
      <Link to={`/groups/${group.id}`} className="block">
        <div
          className={`relative aspect-video bg-gradient-to-br ${group.cover} flex items-end p-5`}
        >
          <div className="absolute inset-0 bg-black/25" />
          <FavoriteButton
            id={group.id}
            type="group"
            className="absolute top-4 right-4"
          />
          <div className="relative z-10">
            <p className="text-2xl font-display font-semibold drop-shadow-neon">
              {group.name}
            </p>
            <p className="text-sm text-white/80 mt-1">
              {company?.name} · {group.fandomName}
            </p>
          </div>
        </div>
        <div className="p-4 text-sm text-white/50">
          {group.memberIds.length} участников
        </div>
      </Link>
    </GlowCard>
  );
}
