import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FavoriteEntry, FavoriteType } from '@/types';

interface FavoritesState {
  items: FavoriteEntry[];
  toggle: (id: string, type: FavoriteType) => void;
  isFavorite: (id: string) => boolean;
  clear: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (id, type) => {
        const exists = get().items.some((i) => i.id === id);
        set({
          items: exists
            ? get().items.filter((i) => i.id !== id)
            : [...get().items, { id, type }],
        });
      },
      isFavorite: (id) => get().items.some((i) => i.id === id),
      clear: () => set({ items: [] }),
    }),
    { name: 'kverse-favorites' }
  )
);
