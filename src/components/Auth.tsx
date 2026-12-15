import { useState, type ReactNode } from 'react';
import { navigate, useApp } from '../context/AppContext';
import { OwlMark } from './Logo';

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F0F7FF] px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm">
        <OwlMark className="mx-auto h-14 w-14" />
        <h1 className="font-display mt-2 text-center text-xl font-bold text-slate-700">{title}</h1>
        {children}
      </div>
    </div>
  );
}

const input = 'mt-3 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-violet-400';
const btn = 'mt-4 w-full rounded-xl bg-violet-500 py-2.5 font-bold text-white';

export function LoginPage() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  return (
    <Frame title="Masuk">
      <input className={input} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className={input} placeholder="Kata sandi" type="password" />
      <button className={btn} onClick={() => email && login(email)}>Masuk</button>
      <p className="mt-3 text-center text-xs text-slate-500">
        <a className="text-violet-500" href="#/forgot">Lupa sandi?</a> · <a className="text-violet-500" href="#/register">Daftar</a>
      </p>
    </Frame>
  );
}

export function RegisterPage() {
  const { login } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  return (
    <Frame title="Daftar">
      <input className={input} placeholder="Nama" value={name} onChange={(e) => setName(e.target.value)} />
      <input className={input} placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className={input} placeholder="Kata sandi" type="password" />
      <button className={btn} onClick={() => email && login(email, name)}>Buat akun</button>
      <p className="mt-3 text-center text-xs text-slate-500">Sudah punya akun? <a className="text-violet-500" href="#/login">Masuk</a></p>
    </Frame>
  );
}

export function ForgotPage() {
  return (
    <Frame title="Lupa Sandi">
      <input className={input} placeholder="Email" />
      <button className={btn} onClick={() => navigate('/login')}>Kirim tautan</button>
    </Frame>
  );
}

export function OnboardingPage() {
  const { user, completeOnboarding } = useApp();
  if (!user) return <LoginPage />;
  return (
    <Frame title={`Halo, ${user.name}!`}>
      <p className="mt-2 text-center text-sm text-slate-500">Siap menjelajahi masa depanmu?</p>
      <button className={btn} onClick={completeOnboarding}>Lanjut ke Dashboard</button>
    </Frame>
  );
}
