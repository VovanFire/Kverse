import { GlowCard } from './GlowCard';
import type { Album } from '@/types';
import { getGroup, getIdol, formatDate } from '@/lib/queries';

export function AlbumCard({ album }: { album: Album }) {
  const group = getGroup(album.groupId);
  const soloArtist = !group ? getIdol(album.groupId) : null;
  const artistName = group?.name ?? soloArtist?.stageName ?? '';

  return (
    <GlowCard gradient={album.cover}>
      <div className={`aspect-square bg-gradient-to-br ${album.cover} relative flex items-end p-4`}>
        <div className="absolute inset-0 bg-black/10" />
        <span className="relative z-10 text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/40">
          {album.type}
        </span>
      </div>
      <div className="p-4">
        <p className="font-display font-medium">{album.title}</p>
        <p className="text-sm text-white/50 mt-1">
          {artistName} · {formatDate(album.releaseDate)}
        </p>
        <p className="text-xs text-white/35 mt-1">{album.trackCount} треков</p>
      </div>
    </GlowCard>
  );
}
