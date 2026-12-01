import { SectionHeading } from '@/components/ui/SectionHeading';
import { CompanyCard } from '@/components/ui/CompanyCard';
import { Button } from '@/components/ui/Button';
import { companies } from '@/data/companies';

export function CompaniesSection() {
  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Индустрия"
        title="Компании"
        action={<Button to="/companies" variant="outline">Все компании</Button>}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {companies.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
      </div>
    </section>
  );
}
