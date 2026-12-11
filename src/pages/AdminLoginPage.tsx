import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import { useAuth } from '@/contexts/AuthContext';
import { SEO } from '@/components/ui/SEO';

export function AdminLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(import.meta.env.VITE_ADMIN_EMAIL || 'admin@poultry.local');
  const [password, setPassword] = useState(import.meta.env.VITE_ADMIN_PASSWORD || 'poultry2026');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/admin/dashboard" replace />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate('/admin/dashboard');
    else setError('Invalid admin credentials. Update .env for production.');
  };

  return (
    <>
      <SEO title="Admin Login" path="/admin" />
      <section className="grid min-h-screen place-items-center bg-premium-gradient px-4 py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.16),transparent_28%)]" />
        <form onSubmit={submit} className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/20 bg-white/95 p-8 shadow-2xl backdrop-blur-2xl">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-royal text-2xl text-white"><FiLock /></div>
          <h1 className="mt-6 text-center text-3xl font-black text-ink">Secure Admin Login</h1>
          <p className="mt-2 text-center text-sm text-slate-500">Update live rates, products, images and analytics.</p>
          <div className="mt-8 grid gap-4">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin email" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-royal" />
            <button className="rounded-full bg-royal px-5 py-3 font-black text-white shadow-premium">Login</button>
            {error && <p className="rounded-2xl bg-crimson/10 px-4 py-3 text-sm font-bold text-crimson">{error}</p>}
          </div>
          <p className="mt-6 text-center text-xs text-slate-400">Demo credentials come from VITE_ADMIN_EMAIL and VITE_ADMIN_PASSWORD.</p>
        </form>
      </section>
    </>
  );
}
