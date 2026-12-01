import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { IdolCard } from '@/components/ui/IdolCard';
import { GroupCard } from '@/components/ui/GroupCard';
import { CompanyCard } from '@/components/ui/CompanyCard';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { idols } from '@/data/idols';
import { groups } from '@/data/groups';
import { companies } from '@/data/companies';

export default function Favorites() {
  const items = useFavoritesStore((s) => s.items);

  const favIdols = idols.filter((i) => items.some((f) => f.id === i.id && f.type === 'idol'));
  const favGroups = groups.filter((g) => items.some((f) => f.id === g.id && f.type === 'group'));
  const favCompanies = companies.filter((c) =>
    items.some((f) => f.id === c.id && f.type === 'company')
  );

  const isEmpty = items.length === 0;

  return (
    <>
      <PageHeader
        eyebrow="Личный кабинет"
        title="Избранное"
        description="Артисты, группы и компании, которые вы сохранили."
      />
      <div className="container-kv pb-24">
        {isEmpty ? (
          <div className="glass rounded-3xl py-24 text-center">
            <p className="text-white/50 mb-6">
              Пока пусто. Нажмите на иконку сердца на карточке артиста, группы
              или компании, чтобы добавить её сюда.
            </p>
            <Button to="/idols">Смотреть айдолов</Button>
          </div>
        ) : (
          <div className="space-y-16">
            {favIdols.length > 0 && (
              <div>
                <h2 className="text-2xl font-display font-semibold mb-6">Айдолы</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {favIdols.map((i) => (
                    <IdolCard key={i.id} idol={i} />
                  ))}
                </div>
              </div>
            )}
            {favGroups.length > 0 && (
              <div>
                <h2 className="text-2xl font-display font-semibold mb-6">Группы</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favGroups.map((g) => (
                    <GroupCard key={g.id} group={g} />
                  ))}
                </div>
              </div>
            )}
            {favCompanies.length > 0 && (
              <div>
                <h2 className="text-2xl font-display font-semibold mb-6">Компании</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {favCompanies.map((c) => (
                    <CompanyCard key={c.id} company={c} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
