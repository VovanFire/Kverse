import { SectionHeading } from '@/components/ui/SectionHeading';
import { IdolCard } from '@/components/ui/IdolCard';
import { Button } from '@/components/ui/Button';
import { popularIdols } from '@/lib/queries';

export function PopularIdols() {
  const items = popularIdols(8);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Рейтинг"
        title="Популярные айдолы"
        description="Артисты, которых сейчас обсуждают больше всего."
        action={<Button to="/idols" variant="outline">Все айдолы</Button>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((idol) => (
          <IdolCard key={idol.id} idol={idol} />
        ))}
      </div>
    </section>
  );
}
