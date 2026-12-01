export type Position =
  | 'Лидер'
  | 'Вокалист'
  | 'Рэпер'
  | 'Танцор'
  | 'Визуал'
  | 'Мейкнэ';

export interface Idol {
  id: string;
  stageName: string;
  realName: string;
  birthDate: string;
  groupId: string | null;
  companyId: string;
  positions: Position[];
  bio: string;
  cover: string; // gradient token, used instead of real photography
  popularity: number; // internal demo sort order, not a claim about real-world rankings
  soloist?: boolean; // true for artists presented on the "Соло" tab
}

export interface Group {
  id: string;
  name: string;
  companyId: string;
  debutDate: string;
  fandomName: string;
  memberIds: string[];
  formerMemberIds: string[];
  bio: string;
  cover: string;
  popularity: number;
}

export interface Company {
  id: string;
  name: string;
  founder: string;
  founded: string;
  headquarters: string;
  bio: string;
  groupIds: string[];
  idolIds: string[];
  cover: string;
}

export type NewsCategory = 'Камбэк' | 'Дебют' | 'Награда' | 'Концерт' | 'Индустрия';

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  date: string;
  cover: string;
  relatedGroupId?: string;
}

export interface Album {
  id: string;
  title: string;
  groupId: string;
  releaseDate: string;
  type: 'Студийный альбом' | 'Мини-альбом' | 'Сингл';
  trackCount: number;
  cover: string;
}

export type FavoriteType = 'idol' | 'group' | 'company';

export interface FavoriteEntry {
  id: string;
  type: FavoriteType;
}
