import { SectionHeading } from '@/components/ui/SectionHeading';
import { GroupCard } from '@/components/ui/GroupCard';
import { Button } from '@/components/ui/Button';
import { popularGroups } from '@/lib/queries';

export function PopularGroups() {
  const items = popularGroups(4);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Рейтинг"
        title="Популярные группы"
        action={<Button to="/groups" variant="outline">Все группы</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((group) => (
          <GroupCard key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}
