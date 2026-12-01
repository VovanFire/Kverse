import { SectionHeading } from '@/components/ui/SectionHeading';
import { AlbumCard } from '@/components/ui/AlbumCard';
import { Button } from '@/components/ui/Button';
import { albums } from '@/data/albums';

export function TopAlbums() {
  const items = albums.slice(0, 4);
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Дискография"
        title="Лучшие альбомы"
        action={<Button to="/albums" variant="outline">Вся дискография</Button>}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {items.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </section>
  );
}
