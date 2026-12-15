import { navigate } from '../context/AppContext';
import { OwlMark } from './Logo';

export function Landing() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F0F7FF] px-6 text-center">
      <OwlMark className="h-24 w-24" />
      <h1 className="font-display mt-4 text-3xl font-bold text-slate-700">
        Future<span className="text-violet-500">Path</span>
      </h1>
      <p className="mt-2 max-w-md text-slate-500">Explore Your Future, Find Your Direction.</p>
      <div className="mt-6 flex gap-3">
        <button onClick={() => navigate('/register')} className="rounded-xl bg-violet-500 px-5 py-2.5 font-bold text-white">Mulai</button>
        <button onClick={() => navigate('/explore')} className="rounded-xl bg-white px-5 py-2.5 font-bold text-slate-600 shadow-sm">Jelajahi</button>
        <button onClick={() => navigate('/login')} className="rounded-xl bg-white px-5 py-2.5 font-bold text-slate-600 shadow-sm">Masuk</button>
      </div>
    </div>
  );
}
