import { PageHeader } from '@/components/ui/PageHeader';
import { CompanyCard } from '@/components/ui/CompanyCard';
import { companies } from '@/data/companies';

export default function Companies() {
  return (
    <>
      <PageHeader
        eyebrow={`${companies.length} компании`}
        title="Компании"
        description="Лейблы, формирующие индустрию — от гигантов до амбициозных новичков."
      />
      <div className="container-kv pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {companies.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>
    </>
  );
}
