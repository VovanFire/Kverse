import { PageHeader } from '@/components/ui/PageHeader';
import { AlbumCard } from '@/components/ui/AlbumCard';
import { NewsCard } from '@/components/ui/NewsCard';
import { albums } from '@/data/albums';
import { news } from '@/data/news';

export default function Comebacks() {
  const sorted = [...albums].sort(
    (a, b) => +new Date(b.releaseDate) - +new Date(a.releaseDate)
  );
  const related = news.filter((n) => n.category === 'Камбэк');

  return (
    <>
      <PageHeader
        eyebrow="Камбэки"
        title="Последние и предстоящие камбэки"
        description="Свежие релизы и анонсы возвращений — в хронологическом порядке."
      />
      <div className="container-kv pb-16 grid grid-cols-2 md:grid-cols-4 gap-5">
        {sorted.map((a) => (
          <AlbumCard key={a.id} album={a} />
        ))}
      </div>
      {related.length > 0 && (
        <div className="container-kv pb-24">
          <h2 className="text-2xl font-display font-semibold mb-6">Новости о камбэках</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
