import type { ReactNode } from 'react';
import { useApp } from '../context/AppContext';

export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', path: '/app' },
  { key: 'explore', label: 'Jelajah', path: '/app/explore' },
  { key: 'guide', label: 'Panduan Pendidikan', path: '/app/guide' },
  { key: 'compare', label: 'Bandingkan Jurusan', path: '/app/compare' },
  { key: 'scholarships', label: 'Beasiswa', path: '/app/scholarships' },
  { key: 'opportunities', label: 'Peluang', path: '/app/opportunities' },
  { key: 'discovery', label: 'Kenali Diri', path: '/app/discovery' },
  { key: 'bookmarks', label: 'Tersimpan', path: '/app/bookmarks' },
  { key: 'profile', label: 'Profil', path: '/app/profile' },
  { key: 'settings', label: 'Pengaturan', path: '/app/settings' },
];

export function Shell({ active, title, children }: { active: string; title: string; children: ReactNode }) {
  const { logout } = useApp();
  return (
    <div className="min-h-screen bg-[#F0F7FF] md:flex">
      <nav className="flex gap-1 overflow-x-auto bg-white p-3 shadow-sm md:w-60 md:flex-col md:overflow-visible">
        {NAV_ITEMS.map((n) => (
          <a
            key={n.key}
            href={'#' + n.path}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-sm font-bold ${
              n.key === active ? 'bg-violet-100 text-violet-600' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {n.label}
          </a>
        ))}
        <button onClick={logout} className="rounded-xl px-3 py-2 text-left text-sm font-bold text-rose-500">Keluar</button>
      </nav>
      <main className="flex-1 p-4 md:p-8">
        <h1 className="font-display mb-4 text-2xl font-bold text-slate-700">{title}</h1>
        {children}
      </main>
    </div>
  );
}
