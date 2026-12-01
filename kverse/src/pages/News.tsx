import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/ui/PageHeader';
import { FilterBar } from '@/components/ui/FilterBar';
import { NewsCard } from '@/components/ui/NewsCard';
import { news } from '@/data/news';
import type { NewsCategory } from '@/types';

const CATEGORIES: NewsCategory[] = ['Камбэк', 'Дебют', 'Награда', 'Концерт', 'Индустрия'];

export default function News() {
  const [filter, setFilter] = useState<NewsCategory | 'all'>('all');
  const filtered = useMemo(
    () => (filter === 'all' ? news : news.filter((n) => n.category === filter)),
    [filter]
  );

  return (
    <>
      <PageHeader
        eyebrow={`${news.length} материалов`}
        title="Новости"
        description="Всё, что происходит в индустрии прямо сейчас."
      />
      <div className="container-kv pb-24">
        <FilterBar
          value={filter}
          onChange={setFilter}
          options={[{ value: 'all', label: 'Все' }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((n) => (
            <NewsCard key={n.id} item={n} />
          ))}
        </div>
      </div>
    </>
  );
}
