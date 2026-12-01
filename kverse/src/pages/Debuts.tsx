import { PageHeader } from '@/components/ui/PageHeader';
import { GroupCard } from '@/components/ui/GroupCard';
import { groups } from '@/data/groups';
import { formatDate } from '@/lib/queries';

export default function Debuts() {
  const sorted = [...groups].sort(
    (a, b) => +new Date(b.debutDate) - +new Date(a.debutDate)
  );
  return (
    <>
      <PageHeader
        eyebrow="Хронология"
        title="Дебюты"
        description="Группы индустрии в порядке от самого свежего дебюта до старожилов сцены."
      />
      <div className="container-kv pb-24 space-y-6">
        {sorted.map((g) => (
          <div key={g.id} className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <span className="text-white/35 text-sm w-32 shrink-0">{formatDate(g.debutDate)}</span>
            <div className="flex-1">
              <GroupCard group={g} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
