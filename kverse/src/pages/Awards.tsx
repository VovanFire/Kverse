import { PageHeader } from '@/components/ui/PageHeader';
import { GlowCard } from '@/components/ui/GlowCard';
import { groups } from '@/data/groups';
import { idols } from '@/data/idols';

const AWARD_CATEGORIES = [
  { title: 'Группа года', winner: [...groups].sort((a, b) => b.popularity - a.popularity)[0] },
  { title: 'Айдол года', winnerIdol: [...idols].sort((a, b) => b.popularity - a.popularity)[0] },
  { title: 'Дебют года', winner: [...groups].sort((a, b) => +new Date(b.debutDate) - +new Date(a.debutDate))[0] },
];

export default function Awards() {
  return (
    <>
      <PageHeader
        eyebrow="KVERSE Awards"
        title="Награды"
        description="Демо-раздел: собственная (вымышленная) ежегодная церемония сайта KVERSE — не отражает реальные чарты или официальные награды индустрии."
      />
      <div className="container-kv pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {AWARD_CATEGORIES.map((cat) => {
          const name = cat.winner?.name ?? cat.winnerIdol?.stageName ?? '—';
          const cover = cat.winner?.cover ?? cat.winnerIdol?.cover ?? 'from-neon-violet to-neon-blue';
          return (
            <GlowCard key={cat.title} gradient={cover}>
              <div className={`aspect-[4/3] bg-gradient-to-br ${cover} flex items-end p-6`}>
                <div className="absolute inset-0 bg-black/20" />
                <div className="relative z-10">
                  <p className="eyebrow text-white/80">{cat.title}</p>
                  <p className="text-2xl font-display font-semibold mt-2">{name}</p>
                </div>
              </div>
            </GlowCard>
          );
        })}
      </div>
    </>
  );
}
