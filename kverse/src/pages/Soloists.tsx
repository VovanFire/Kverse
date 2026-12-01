import { PageHeader } from '@/components/ui/PageHeader';
import { IdolCard } from '@/components/ui/IdolCard';
import { soloists } from '@/lib/queries';

export default function Soloists() {
  const items = [...soloists()].sort((a, b) => b.popularity - a.popularity);

  return (
    <>
      <PageHeader
        eyebrow={`${items.length} артиста`}
        title="Соло-исполнители"
        description="Артисты, выступающие вне состава группы — сольные проекты внутри тех же компаний."
      />
      <div className="container-kv pb-24 grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((idol) => (
          <IdolCard key={idol.id} idol={idol} />
        ))}
      </div>
    </>
  );
}
