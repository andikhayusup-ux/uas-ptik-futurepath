import { useEffect } from 'react';
import { AppProvider, navigate, useApp, useHashRoute } from './context/AppContext';
import { Landing } from './components/Landing';
import { LoginPage, RegisterPage, ForgotPage, OnboardingPage } from './components/Auth';
import { Shell, NAV_ITEMS } from './components/Shell';
import { DetailModal } from './components/ContentCard';
import { ToastStack } from './components/ui';
import { OwlMark } from './components/Logo';
import { ExplorePage } from './pages/Explore';
import { DashboardPage } from './pages/Dashboard';
import { EducationGuidePage, CompareMajorsPage } from './pages/Guides';
import { ScholarshipFinderPage, OpportunityBoardPage } from './pages/Opportunities';
import { SelfDiscoveryPage } from './pages/SelfDiscovery';
import { BookmarksPage, ProfilePage, SettingsPage } from './pages/Account';

// ---------------- Splash screen ----------------
function Splash() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F0F7FF]">
      <OwlMark className="animate-bob h-24 w-24" />
      <p className="font-display mt-4 text-xl font-bold text-slate-700">
        Future<span className="text-violet-500">Path</span>
      </p>
      <p className="mt-1 text-xs font-semibold text-slate-400">Explore Your Future, Find Your Direction.</p>
      <div className="progress-ind mt-6 h-1.5 w-40 rounded-full bg-slate-200/70" />
    </div>
  );
}

// ---------------- Halaman publik /explore ----------------
function PublicExplore() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return <ExplorePage inApp={false} />;
}

// ---------------- Rooter utama ----------------
function Router() {
  const route = useHashRoute();
  const { user, ready } = useApp();
  const path = route.split('?')[0];

  useEffect(() => { window.scrollTo(0, 0); }, [path]);

  if (!ready) return <Splash />;

  // Publik
  if (path === '/' || path === '') return <Landing />;
  if (path === '/explore') return <PublicExplore />;
  if (path === '/login') return <LoginPage />;
  if (path === '/register') return <RegisterPage />;
  if (path === '/forgot') return <ForgotPage />;
  if (path === '/onboarding') return <OnboardingPage />;

  // Area terautentikasi
  if (path.startsWith('/app')) {
    if (!user) return <LoginPage />;
    if (!user.onboarded) return <OnboardingPage />;

    const nav = NAV_ITEMS.find((n) => n.path === path) ?? NAV_ITEMS[0];
    let page: React.ReactNode;
    switch (path) {
      case '/app': page = <DashboardPage />; break;
      case '/app/explore': page = <ExplorePage inApp />; break;
      case '/app/guide': page = <EducationGuidePage />; break;
      case '/app/compare': page = <CompareMajorsPage />; break;
      case '/app/scholarships': page = <ScholarshipFinderPage />; break;
      case '/app/opportunities': page = <OpportunityBoardPage />; break;
      case '/app/discovery': page = <SelfDiscoveryPage />; break;
      case '/app/bookmarks': page = <BookmarksPage />; break;
      case '/app/profile': page = <ProfilePage />; break;
      case '/app/settings': page = <SettingsPage />; break;
      default: page = <DashboardPage />;
    }
    return (
      <Shell active={nav.key} title={nav.label}>
        {page}
      </Shell>
    );
  }

  // Fallback: 404 ringan → landing
  return <Landing />;
}

export default function App() {
  return (
    <AppProvider>
      <Router />
      <DetailModal />
      <ToastStack />
    </AppProvider>
  );
}

// Cegah hash kosong saat pertama dibuka
if (!window.location.hash) window.location.hash = '#/';
export { navigate };
