import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="grid min-h-screen place-items-center bg-soft px-4 text-center">
      <div>
        <p className="text-8xl font-black text-royal">404</p>
        <h1 className="mt-4 text-3xl font-black text-ink">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
        <div className="mt-8"><Button to="/">Back Home</Button></div>
      </div>
    </section>
  );
}
