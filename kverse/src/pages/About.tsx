import { PageHeader } from '@/components/ui/PageHeader';

const STACK = [
  'React', 'Vite', 'TypeScript', 'Tailwind CSS', 'GSAP',
  'Framer Motion', 'Three.js', 'Lenis', 'React Router', 'Zustand',
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="О проекте"
        title="KVERSE"
        description="Не блог и не новостной портал — цифровой опыт, посвящённый K-pop."
      />
      <div className="container-kv pb-24 max-w-3xl space-y-10 text-white/70 leading-relaxed">
        <p>
          KVERSE создаётся как премиальный digital-experience о мире K-pop —
          вдохновлённый лучшими сайтами Awwwards. Каждый экран задуман как
          отдельная сцена: с кинематографичной типографикой, плавными
          анимациями и атмосферой, в которой хочется остаться подольше даже
          без цели что-то конкретное найти.
        </p>
        <div>
          <h2 className="text-white text-xl font-display font-semibold mb-4">
            Технологический стек
          </h2>
          <div className="flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span
                key={s}
                className="px-4 py-2 rounded-full glass text-sm text-white/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-white text-xl font-display font-semibold mb-4">
            Статус проекта
          </h2>
          <p>
            Текущая версия — фронтенд-каркас с полной системой роутинга и
            дизайн-системой. Каталог наполнен реальными компаниями (HYBE, SM,
            YG, JYP) и группами с проверенными базовыми данными об артистах
            (сценическое имя, настоящее имя, дата рождения, позиция,
            компания). Фотографии артистов заменены градиентными заглушками —
            интеграция реальных изображений, а также Supabase/Firebase, SSR и
            PWA-офлайн-режим — следующие шаги роадмапа.
          </p>
          <p className="text-sm text-white/40">
            Раздел «Награды» — вымышленная демонстрационная церемония самого
            сайта KVERSE и не отражает реальные чарты, титулы или официальные
            награды индустрии.
          </p>
        </div>
      </div>
    </>
  );
}
