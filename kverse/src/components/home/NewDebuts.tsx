import { SectionHeading } from '@/components/ui/SectionHeading';
import { GroupCard } from '@/components/ui/GroupCard';
import { Button } from '@/components/ui/Button';
import { groups } from '@/data/groups';

export function NewDebuts() {
  const items = [...groups]
    .sort((a, b) => +new Date(b.debutDate) - +new Date(a.debutDate))
    .slice(0, 2);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Свежая кровь"
        title="Новые дебюты"
        action={<Button to="/debuts" variant="outline">Все дебюты</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((g) => (
          <GroupCard key={g.id} group={g} />
        ))}
      </div>
    </section>
  );
}
