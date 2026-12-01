import { SectionHeading } from '@/components/ui/SectionHeading';
import { AlbumCard } from '@/components/ui/AlbumCard';
import { Button } from '@/components/ui/Button';
import { albums } from '@/data/albums';

export function LatestComebacks() {
  const items = [...albums]
    .sort((a, b) => +new Date(b.releaseDate) - +new Date(a.releaseDate))
    .slice(0, 4);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Свежее"
        title="Последние камбэки"
        action={<Button to="/comebacks" variant="outline">Все камбэки</Button>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </section>
  );
}
