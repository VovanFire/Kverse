import { idols } from '@/data/idols';
import { groups } from '@/data/groups';
import { companies } from '@/data/companies';
import { albums } from '@/data/albums';

export const getIdol = (id: string) => idols.find((i) => i.id === id);
export const getGroup = (id: string) => groups.find((g) => g.id === id);
export const getCompany = (id: string) => companies.find((c) => c.id === id);

export const getGroupMembers = (groupId: string) =>
  idols.filter((i) => i.groupId === groupId);

export const getGroupAlbums = (groupId: string) =>
  albums.filter((a) => a.groupId === groupId);

// Solo releases store the idol's own id in the `groupId` field of Album,
// since there is no separate "group" entity for a solo act.
export const getIdolAlbums = (idolId: string) =>
  albums.filter((a) => a.groupId === idolId);

export const getCompanyGroups = (companyId: string) =>
  groups.filter((g) => g.companyId === companyId);

export const popularIdols = (limit = 8) =>
  [...idols].sort((a, b) => b.popularity - a.popularity).slice(0, limit);

export const popularGroups = (limit = 6) =>
  [...groups].sort((a, b) => b.popularity - a.popularity).slice(0, limit);

export const soloists = () => idols.filter((i) => i.soloist);

export const calcAge = (birthDate: string) => {
  const diff = Date.now() - new Date(birthDate).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
};

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export type SearchResult =
  | { kind: 'idol'; item: (typeof idols)[number] }
  | { kind: 'group'; item: (typeof groups)[number] }
  | { kind: 'company'; item: (typeof companies)[number] };

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: SearchResult[] = [];

  idols.forEach((i) => {
    if (i.stageName.toLowerCase().includes(q) || i.realName.toLowerCase().includes(q)) {
      results.push({ kind: 'idol', item: i });
    }
  });
  groups.forEach((g) => {
    if (g.name.toLowerCase().includes(q)) results.push({ kind: 'group', item: g });
  });
  companies.forEach((c) => {
    if (c.name.toLowerCase().includes(q)) results.push({ kind: 'company', item: c });
  });

  return results;
}
