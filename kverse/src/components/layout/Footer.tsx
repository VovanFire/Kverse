import { Link } from 'react-router-dom';

const COLUMNS = [
  {
    title: 'Каталог',
    links: [
      { to: '/idols', label: 'Айдолы' },
      { to: '/groups', label: 'Группы' },
      { to: '/soloists', label: 'Соло' },
      { to: '/companies', label: 'Компании' },
      { to: '/albums', label: 'Альбомы' },
    ],
  },
  {
    title: 'Индустрия',
    links: [
      { to: '/news', label: 'Новости' },
      { to: '/comebacks', label: 'Камбэки' },
      { to: '/debuts', label: 'Дебюты' },
      { to: '/awards', label: 'Награды' },
      { to: '/concerts', label: 'Концерты' },
    ],
  },
  {
    title: 'Личный кабинет',
    links: [
      { to: '/favorites', label: 'Избранное' },
      { to: '/settings', label: 'Настройки' },
      { to: '/search', label: 'Поиск' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line mt-32">
      <div className="container-kv py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <span className="text-xl font-display font-semibold">
            K<span className="text-gradient">VERSE</span>
          </span>
          <p className="text-white/45 text-sm mt-4 max-w-xs">
            Цифровой опыт, посвящённый K-pop: айдолы, группы, компании и
            индустрия — в одном премиальном пространстве.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm text-white/40 mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/65 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-kv py-6 border-t border-line flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/35">
        <p>© {new Date().getFullYear()} KVERSE. Учебный демо-проект.</p>
        <Link to="/about" className="hover:text-white/70">
          О проекте
        </Link>
      </div>
    </footer>
  );
}
