import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { GroupCard } from '@/components/ui/GroupCard';
import { groups } from '@/data/groups';
import { companies } from '@/data/companies';

export default function Groups() {
  const [filter, setFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    const list = filter === 'all' ? groups : groups.filter((g) => g.companyId === filter);
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [filter]);

  return (
    <>
      <PageHeader
        eyebrow={`${groups.length} групп`}
        title="Группы"
        description="Все группы индустрии — от дебютных составов до легенд сцены."
      />
      <div className="container-kv pb-24">
        <FilterBar
          value={filter}
          onChange={setFilter}
          options={[{ value: 'all', label: 'Все' }, ...companies.map((c) => ({ value: c.id, label: c.name }))]}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </>
  );
}
