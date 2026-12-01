import { PageHeader } from '@/components/ui/PageHeader';
import { AlbumCard } from '@/components/ui/AlbumCard';
import { albums } from '@/data/albums';

export default function Albums() {
  const sorted = [...albums].sort(
    (a, b) => +new Date(b.releaseDate) - +new Date(a.releaseDate)
  );
  return (
    <>
      <PageHeader
        eyebrow={`${albums.length} релизов`}
        title="Альбомы"
        description="Полная дискография индустрии в хронологическом порядке."
      />
      <div className="container-kv pb-24 grid grid-cols-2 md:grid-cols-4 gap-5">
        {sorted.map((a) => (
          <AlbumCard key={a.id} album={a} />
        ))}
      </div>
    </>
  );
}
