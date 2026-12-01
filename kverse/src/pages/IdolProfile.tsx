import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getIdol, getGroup, getCompany, getIdolAlbums, calcAge, formatDate } from '@/lib/queries';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { GlowCard } from '@/components/ui/GlowCard';
import { AlbumCard } from '@/components/ui/AlbumCard';

export default function IdolProfile() {
  const { id } = useParams();
  const idol = id ? getIdol(id) : undefined;

  if (!idol) return <Navigate to="/idols" replace />;

  const group = idol.groupId ? getGroup(idol.groupId) : null;
  const company = getCompany(idol.companyId);
  const soloAlbums = idol.soloist ? getIdolAlbums(idol.id) : [];

  const stats: [string, string][] = [
    ['Настоящее имя', idol.realName],
    ['Дата рождения', `${formatDate(idol.birthDate)} (${calcAge(idol.birthDate)} лет)`],
    ['Позиции', idol.positions.join(', ')],
    ['Группа', group ? group.name : idol.soloist ? 'Соло-артист' : '— (бывший участник)'],
    ['Компания', company ? company.name : '—'],
  ];

  return (
    <>
      <section className="relative">
        <div className={`h-[52vh] bg-gradient-to-br ${idol.cover} relative flex items-end`}>
          <div className="absolute inset-0 bg-gradient-to-t from-void via-black/20 to-black/10" />
          <div className="container-kv relative z-10 pb-10 flex items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eyebrow text-white/80">{idol.positions.join(' · ')}</span>
              <h1 className="text-5xl md:text-7xl font-display font-semibold mt-3 drop-shadow-neon">
                {idol.stageName}
              </h1>
              {group && (
                <Link to={`/groups/${group.id}`} className="text-white/80 mt-2 inline-block hover:text-white">
                  {group.name}
                </Link>
              )}
            </motion.div>
            <FavoriteButton id={idol.id} type="idol" className="h-12 w-12 shrink-0" />
          </div>
        </div>
      </section>

      <div className="container-kv py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-12">
          <div>
            <h2 className="text-2xl font-display font-semibold mb-4">О артисте</h2>
            <p className="text-white/60 leading-relaxed">{idol.bio}</p>
          </div>

          {soloAlbums.length > 0 && (
            <div>
              <h2 className="text-2xl font-display font-semibold mb-6">Дискография</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {soloAlbums.map((a) => (
                  <AlbumCard key={a.id} album={a} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <GlowCard className="p-6">
            <h2 className="text-lg font-display font-semibold mb-5">Профиль</h2>
            <dl className="space-y-4">
              {stats.map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm gap-4">
                  <dt className="text-white/40">{label}</dt>
                  <dd className="text-right text-white/80">{value}</dd>
                </div>
              ))}
            </dl>
          </GlowCard>
        </div>
      </div>
    </>
  );
}
