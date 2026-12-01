import { Link } from 'react-router-dom';
import { GlowCard } from './GlowCard';
import type { Company } from '@/types';

export function CompanyCard({ company }: { company: Company }) {
  return (
    <GlowCard gradient={company.cover}>
      <Link to={`/companies/${company.id}`} className="block p-6">
        <div
          className={`h-12 w-12 rounded-xl bg-gradient-to-br ${company.cover} mb-5`}
        />
        <p className="text-xl font-display font-semibold">{company.name}</p>
        <p className="text-sm text-white/50 mt-2 line-clamp-2">{company.bio}</p>
        <div className="mt-4 text-xs text-white/40">
          {company.groupIds.length} групп · с {company.founded} года
        </div>
      </Link>
    </GlowCard>
  );
}
