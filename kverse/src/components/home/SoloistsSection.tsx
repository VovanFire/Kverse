import { SectionHeading } from '@/components/ui/SectionHeading';
import { IdolCard } from '@/components/ui/IdolCard';
import { Button } from '@/components/ui/Button';
import { soloists } from '@/lib/queries';

export function SoloistsSection() {
  const items = [...soloists()].sort((a, b) => b.popularity - a.popularity);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Вне группы"
        title="Соло-исполнители"
        description="Артисты компаний, которые сейчас выступают как самостоятельные соло-проекты."
        action={<Button to="/soloists" variant="outline">Все соло</Button>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((idol) => (
          <IdolCard key={idol.id} idol={idol} />
        ))}
      </div>
    </section>
  );
}
