import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/ui/PageHeader';
import { searchAll } from '@/lib/queries';

const KIND_LABEL: Record<string, string> = {
  idol: 'Айдол',
  group: 'Группа',
  company: 'Компания',
};

const KIND_PATH: Record<string, string> = {
  idol: 'idols',
  group: 'groups',
  company: 'companies',
};

export default function Search() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchAll(query), [query]);

  return (
    <>
      <PageHeader eyebrow="Поиск" title="Найдите артиста, группу или компанию" />
      <div className="container-kv pb-24">
        <div className="relative max-w-2xl">
          <svg
            className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Например, NEBULA или Ха-ын..."
            className="w-full glass rounded-full pl-14 pr-6 py-4 text-lg outline-none placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-neon-blue"
          />
        </div>

        <div className="mt-10 space-y-2 max-w-2xl">
          {query && results.length === 0 && (
            <p className="text-white/40">Ничего не найдено по запросу «{query}».</p>
          )}
          {results.map((r) => {
            const name = 'stageName' in r.item ? r.item.stageName : r.item.name;
            return (
              <Link
                key={`${r.kind}-${r.item.id}`}
                to={`/${KIND_PATH[r.kind]}/${r.item.id}`}
                className="flex items-center justify-between glass rounded-xl px-5 py-4 hover:bg-white/[0.06] transition-colors"
              >
                <span className="font-medium">{name}</span>
                <span className="text-xs uppercase tracking-widest text-white/40">
                  {KIND_LABEL[r.kind]}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
