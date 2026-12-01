import { SectionHeading } from '@/components/ui/SectionHeading';
import { NewsCard } from '@/components/ui/NewsCard';
import { Button } from '@/components/ui/Button';
import { news } from '@/data/news';

export function NewsSection() {
  const items = news.slice(0, 3);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Медиа"
        title="Новости индустрии"
        action={<Button to="/news" variant="outline">Все новости</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((n) => (
          <NewsCard key={n.id} item={n} />
        ))}
      </div>
    </section>
  );
}
