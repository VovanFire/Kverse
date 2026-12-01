import { PageHeader } from '@/components/ui/PageHeader';
import { GlowCard } from '@/components/ui/GlowCard';
import { groups } from '@/data/groups';

const TOURS = [
  { groupId: 'blackpink', title: 'Deadline World Tour', cities: ['Гоян', 'Лондон (Уэмбли)', 'Города Северной Америки и Европы'], note: 'Стартовал 5 июля 2026 года на стадионе в Гояне.' },
  { groupId: 'stray-kids', title: 'Run It World Tour', cities: ['В поддержку мини-альбома This & That'], note: 'Анонсирован вместе с синглом «RUN IT» и релизом 7 августа 2026 года.' },
  { groupId: 'babymonster', title: 'CHOOM World Tour', cities: ['Сеул', 'Южная Америка', 'Европа', 'Океания'], note: 'Стартовал в Сеуле 26 июня 2026 года.' },
];

export default function Concerts() {
  return (
    <>
      <PageHeader
        eyebrow="Live"
        title="Концерты и туры"
        description="Актуальные мировые туры реальных групп индустрии."
      />
      <div className="container-kv pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOURS.map((tour) => {
          const group = groups.find((g) => g.id === tour.groupId)!;
          return (
            <GlowCard key={tour.title} gradient={group.cover}>
              <div className={`aspect-[4/3] bg-gradient-to-br ${group.cover} relative flex items-end p-6`}>
                <div className="absolute inset-0 bg-black/25" />
                <div className="relative z-10">
                  <p className="eyebrow text-white/80">{group.name}</p>
                  <p className="text-xl font-display font-semibold mt-2">{tour.title}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-white/50">{tour.cities.join(' · ')}</p>
                <p className="text-xs text-white/35 mt-2">{tour.note}</p>
              </div>
            </GlowCard>
          );
        })}
      </div>
    </>
  );
}
