import type { ReactNode } from 'react';

export function ToastStack() { return null; }

export function PagePlaceholder({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="font-display text-lg font-bold text-slate-700">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">
        {children ?? 'Halaman ini masih placeholder. Ganti file ini dengan versi aslimu.'}
      </p>
    </div>
  );
}
