import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="container-kv py-40 text-center">
      <p className="eyebrow">404</p>
      <h1 className="text-5xl md:text-7xl font-display font-semibold mt-4 text-gradient">
        Страница потерялась в космосе
      </h1>
      <p className="text-white/50 mt-6">
        Такой страницы не существует — но вселенная KVERSE куда больше.
      </p>
      <div className="mt-10">
        <Button to="/">На главную</Button>
      </div>
    </div>
  );
}
