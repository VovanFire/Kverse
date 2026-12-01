import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { IdolCard } from '@/components/ui/IdolCard';
import { idols } from '@/data/idols';
import type { Position } from '@/types';

const POSITIONS: Position[] = ['Лидер', 'Вокалист', 'Рэпер', 'Танцор', 'Визуал', 'Мейкнэ'];

export default function Idols() {
  const [filter, setFilter] = useState<Position | 'all'>('all');

  const filtered = useMemo(() => {
    const list = filter === 'all' ? idols : idols.filter((i) => i.positions.includes(filter));
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [filter]);

  return (
    <>
      <PageHeader
        eyebrow={`${idols.length} артистов`}
        title="Айдолы"
        description="Полный каталог артистов KVERSE с профилями, статистикой и дискографией."
      />
      <div className="container-kv pb-24">
        <FilterBar
          value={filter}
          onChange={setFilter}
          options={[{ value: 'all', label: 'Все' }, ...POSITIONS.map((p) => ({ value: p, label: p }))]}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {filtered.map((idol) => (
            <IdolCard key={idol.id} idol={idol} />
          ))}
        </div>
      </div>
    </>
  );
}
