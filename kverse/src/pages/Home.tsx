import { Hero } from '@/components/home/Hero';
import { PopularIdols } from '@/components/home/PopularIdols';
import { PopularGroups } from '@/components/home/PopularGroups';
import { SoloistsSection } from '@/components/home/SoloistsSection';
import { LatestComebacks } from '@/components/home/LatestComebacks';
import { TopAlbums } from '@/components/home/TopAlbums';
import { CompaniesSection } from '@/components/home/CompaniesSection';
import { NewsSection } from '@/components/home/NewsSection';
import { NewDebuts } from '@/components/home/NewDebuts';
import { IndustryMap } from '@/components/home/IndustryMap';

export default function Home() {
  return (
    <>
      <Hero />
      <PopularIdols />
      <PopularGroups />
      <SoloistsSection />
      <LatestComebacks />
      <TopAlbums />
      <CompaniesSection />
      <NewsSection />
      <NewDebuts />
      <IndustryMap />
    </>
  );
}
