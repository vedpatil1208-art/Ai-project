import { useCallback, useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import type { ActivePage, DashboardStats } from './types/research.ts';
import { Sidebar } from './components/Sidebar.tsx';
import { DashboardView } from './components/DashboardView.tsx';
import { CreateProposalView } from './components/CreateProposalView.tsx';
import { HistoryView } from './components/HistoryView.tsx';
import { ValidationResultsView } from './components/ValidationResultsView.tsx';
import { AboutProjectView } from './components/AboutProjectView.tsx';
import { parseApiResponse } from './utils/api.ts';

const PAGE_TITLES: Record<ActivePage, string> = {
  dashboard: 'Dashboard',
  create: 'Create Proposal',
  history: 'History',
  validation: 'Validation Results',
  about: 'About Project',
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const res = await fetch('/api/stats');
      const data = await parseApiResponse<DashboardStats>(res);
      setStats(data);
    } catch (err) {
      setStatsError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to ResearchMate AI backend.'
      );
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <div className="flex min-h-screen bg-[#0B1120] text-slate-100">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Single-Row Top Header */}
        <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-800/80 bg-[#0D1526]/80 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-slate-300 whitespace-nowrap">
              {PAGE_TITLES[activePage]}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {activePage !== 'create' && (
              <button
                type="button"
                onClick={() => setActivePage('create')}
                className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                New Proposal
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 px-5 py-6 sm:px-8 sm:py-8">
          {activePage === 'dashboard' && (
            <DashboardView
              stats={stats}
              loading={statsLoading}
              error={statsError}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'create' && (
            <CreateProposalView
              onProposalCreated={() => {
                fetchStats();
              }}
              onProposalUpdated={() => {
                fetchStats();
              }}
            />
          )}

          {activePage === 'history' && (
            <HistoryView
              onDataChanged={fetchStats}
              onNavigateCreate={() => setActivePage('create')}
            />
          )}

          {activePage === 'validation' && (
            <ValidationResultsView
              onDataChanged={fetchStats}
              onNavigateCreate={() => setActivePage('create')}
            />
          )}

          {activePage === 'about' && <AboutProjectView />}
        </main>
      </div>
    </div>
  );
}
