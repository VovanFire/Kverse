import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getGroup, getCompany, getGroupMembers, getGroupAlbums, formatDate } from '@/lib/queries';
import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { IdolCard } from '@/components/ui/IdolCard';
import { AlbumCard } from '@/components/ui/AlbumCard';
import { idols } from '@/data/idols';

export default function GroupProfile() {
  const { id } = useParams();
  const group = id ? getGroup(id) : undefined;

  if (!group) return <Navigate to="/groups" replace />;

  const company = getCompany(group.companyId);
  const members = getGroupMembers(group.id);
  const formerMembers = idols.filter((i) => group.formerMemberIds.includes(i.id));
  const groupAlbums = getGroupAlbums(group.id);

  return (
    <>
      <section className="relative">
        <div className={`h-[46vh] bg-gradient-to-br ${group.cover} relative flex items-end`}>
          <div className="absolute inset-0 bg-gradient-to-t from-void via-black/20 to-black/10" />
          <div className="container-kv relative z-10 pb-10 flex items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eyebrow text-white/80">{group.fandomName}</span>
              <h1 className="text-5xl md:text-7xl font-display font-semibold mt-3 drop-shadow-neon">
                {group.name}
              </h1>
              {company && (
                <Link to={`/companies/${company.id}`} className="text-white/80 mt-2 inline-block hover:text-white">
                  {company.name}
                </Link>
              )}
            </motion.div>
            <FavoriteButton id={group.id} type="group" className="h-12 w-12 shrink-0" />
          </div>
        </div>
      </section>

      <div className="container-kv py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-display font-semibold mb-4">История</h2>
            <p className="text-white/60 leading-relaxed">{group.bio}</p>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-white/40">Дата дебюта</span>
              <span>{formatDate(group.debutDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Фандом</span>
              <span>{group.fandomName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Участников</span>
              <span>{members.length}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-display font-semibold mb-6">Участники</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {members.map((m) => (
              <IdolCard key={m.id} idol={m} />
            ))}
          </div>
        </div>

        {formerMembers.length > 0 && (
          <div>
            <h2 className="text-2xl font-display font-semibold mb-6">Бывшие участники</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {formerMembers.map((m) => (
                <IdolCard key={m.id} idol={m} />
              ))}
            </div>
          </div>
        )}

        {groupAlbums.length > 0 && (
          <div>
            <h2 className="text-2xl font-display font-semibold mb-6">Дискография</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {groupAlbums.map((a) => (
                <AlbumCard key={a.id} album={a} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
