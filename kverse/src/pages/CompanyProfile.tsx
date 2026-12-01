import { useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getCompany, getCompanyGroups } from '@/lib/queries';
import { GroupCard } from '@/components/ui/GroupCard';

export default function CompanyProfile() {
  const { id } = useParams();
  const company = id ? getCompany(id) : undefined;

  if (!company) return <Navigate to="/companies" replace />;

  const companyGroups = getCompanyGroups(company.id);

  return (
    <>
      <section className="relative">
        <div className={`h-[40vh] bg-gradient-to-br ${company.cover} relative flex items-end`}>
          <div className="absolute inset-0 bg-gradient-to-t from-void via-black/20 to-black/10" />
          <div className="container-kv relative z-10 pb-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eyebrow text-white/80">с {company.founded} года</span>
              <h1 className="text-5xl md:text-7xl font-display font-semibold mt-3 drop-shadow-neon">
                {company.name}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="container-kv py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-display font-semibold mb-4">История</h2>
            <p className="text-white/60 leading-relaxed">{company.bio}</p>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-white/40">Основатель</span>
              <span>{company.founder}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Основана</span>
              <span>{company.founded}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Штаб-квартира</span>
              <span>{company.headquarters}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/40">Групп</span>
              <span>{companyGroups.length}</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-display font-semibold mb-6">Группы лейбла</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyGroups.map((g) => (
              <GroupCard key={g.id} group={g} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
