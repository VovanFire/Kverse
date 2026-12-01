import clsx from 'clsx';
import { PageHeader } from '@/components/ui/PageHeader';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';

export default function Settings() {
  const { theme, language, setTheme, setLanguage } = useSettingsStore();
  const clearFavorites = useFavoritesStore((s) => s.clear);

  return (
    <>
      <PageHeader eyebrow="Личный кабинет" title="Настройки" />
      <div className="container-kv pb-24 max-w-2xl space-y-10">
        <section>
          <h2 className="text-sm text-white/40 mb-4">Тема оформления</h2>
          <div className="flex gap-3">
            {(['dark', 'midnight'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={clsx(
                  'flex-1 rounded-2xl glass p-5 text-left transition-colors',
                  theme === t && 'ring-2 ring-neon-violet'
                )}
              >
                <p className="font-display font-medium capitalize">
                  {t === 'dark' ? 'Dark Luxury' : 'Midnight'}
                </p>
                <p className="text-xs text-white/40 mt-1">
                  {t === 'dark' ? 'Стандартная тёмная тема KVERSE' : 'Более глубокий, холодный контраст'}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm text-white/40 mb-4">Язык</h2>
          <div className="flex gap-3">
            {(['ru', 'en'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={clsx(
                  'px-6 py-3 rounded-full glass text-sm transition-colors',
                  language === l && 'ring-2 ring-neon-blue'
                )}
              >
                {l === 'ru' ? 'Русский' : 'English'}
              </button>
            ))}
          </div>
          <p className="text-xs text-white/30 mt-3">
            Английская локализация появится в следующей версии.
          </p>
        </section>

        <section>
          <h2 className="text-sm text-white/40 mb-4">Данные</h2>
          <button
            onClick={clearFavorites}
            className="px-6 py-3 rounded-full border border-white/15 text-sm text-white/70 hover:border-red-400/50 hover:text-red-300 transition-colors"
          >
            Очистить избранное
          </button>
        </section>
      </div>
    </>
  );
}
