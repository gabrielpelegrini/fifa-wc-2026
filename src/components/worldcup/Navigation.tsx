'use client';

import { useShallow } from 'zustand/react/shallow';
import { useWorldCupStore } from '@/store/worldCupStore';
import { cn } from '@/lib/utils';
import { Calendar, Trophy, GitBranch, Moon, Sun, Radio, RefreshCw, LayoutGrid, BarChart3 } from 'lucide-react';
import { useTheme } from 'next-themes';

const TABS = [
  { id: 'live', label: 'Ao Vivo', icon: Radio },
  { id: 'calendar', label: 'Calendario', icon: Calendar },
  { id: 'groups', label: 'Grupos', icon: Trophy },
  { id: 'bracket', label: 'Mata-mata', icon: GitBranch },
  { id: 'visual', label: 'Chave', icon: LayoutGrid },
  { id: 'stats', label: 'Estatisticas', icon: BarChart3 },
];

export default function Navigation() {
  // ⚡ Bolt Optimization: Use useShallow selector to prevent re-renders when unrelated store properties update
  const {
    activeTab,
    setActiveTab,
    timezone,
    setTimezone,
    liveMatches,
    lastPollTime,
    isRefreshing,
    refreshNow,
  } = useWorldCupStore(useShallow(state => ({
    activeTab: state.activeTab,
    setActiveTab: state.setActiveTab,
    timezone: state.timezone,
    setTimezone: state.setTimezone,
    liveMatches: state.liveMatches,
    lastPollTime: state.lastPollTime,
    isRefreshing: state.isRefreshing,
    refreshNow: state.refreshNow,
  })));
  const { theme, setTheme, resolvedTheme } = useTheme();
  const liveCount = Object.keys(liveMatches).length;

  return (
    <header className="sticky top-0 z-50 border-b border-fifa-green/20 bg-gradient-to-r from-fifa-green-dark via-background to-background dark:from-fifa-green-dark/40 dark:via-background dark:to-background backdrop-blur supports:[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-7xl px-2 sm:px-4">
        {/* Top bar */}
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-fifa-green text-primary-foreground">
              <span className="text-base font-black leading-none">WC</span>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold leading-tight tracking-tight">
                Copa do Mundo <span className="text-fifa-gold dark:text-fifa-gold">FIFA 2026</span>
              </h1>
              <p className="text-[11px] sm:text-xs text-muted-foreground leading-tight">
                Canadá · México · EUA
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {/* Live indicator */}
            {liveCount > 0 && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-red-400 mr-1 live-glow rounded-md px-1.5 py-0.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                {liveCount} ao vivo
              </span>
            )}
            {/* Refresh button */}
            <button
              onClick={() => refreshNow()}
              disabled={isRefreshing}
              className="rounded-md p-1.5 hover:bg-fifa-green/10 transition-colors flex items-center gap-1 text-muted-foreground hover:text-fifa-green focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              title="Atualizar dados agora"
              aria-label="Atualizar dados agora"
            >
              <RefreshCw aria-hidden="true" className={cn('h-3.5 w-3.5', isRefreshing && 'animate-spin')} />
              <span className="hidden sm:inline text-xs">Atualizar</span>
            </button>
            {/* Dark mode */}
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="rounded-md p-1.5 hover:bg-fifa-gold/10 transition-colors text-muted-foreground hover:text-fifa-gold focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Alternar tema"
            >
              <Sun aria-hidden="true" className="h-3.5 w-3.5 dark:hidden" />
              <Moon aria-hidden="true" className="h-3.5 w-3.5 hidden dark:block" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav className="flex gap-0 -mb-px overflow-x-auto" role="tablist">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const showBadge = tab.id === 'live' && liveCount > 0;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all relative',
                  activeTab === tab.id
                    ? 'border-fifa-green text-fifa-green dark:text-fifa-green'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30'
                )}
              >
                {showBadge ? (
                  <span className="relative flex h-3.5 w-3.5 sm:h-4 sm:w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <Icon className="relative h-3.5 w-3.5 sm:h-4 sm:w-4 text-red-400" />
                  </span>
                ) : (
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                )}
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Timezone + last poll */}
        <div className="flex items-center justify-between py-1.5 text-xs text-muted-foreground border-b border-fifa-green/10">
          <div className="flex items-center gap-2">
            <span>Fuso:</span>
            <select
              value={timezone}
              onChange={e => setTimezone(e.target.value)}
              className="bg-transparent border-b border-muted-foreground/30 px-1 py-0.5 text-xs focus:outline-none focus:border-fifa-green cursor-pointer"
            >
              <option value="America/Sao_Paulo">Brasília (UTC-3)</option>
              <option value="UTC">UTC</option>
              <option value="America/Mexico_City">Cidade do México (UTC-6)</option>
              <option value="America/New_York">New York (UTC-5)</option>
              <option value="America/Los_Angeles">Los Angeles (UTC-8)</option>
              <option value="Europe/London">Londres (UTC+0)</option>
              <option value="Asia/Tokyo">Tóquio (UTC+9)</option>
            </select>
          </div>
          {lastPollTime && (
            <span className="hidden sm:inline">
              Atualizado há{' '}
              {Math.round((Date.now() - new Date(lastPollTime).getTime()) / 60000)}min
            </span>
          )}
        </div>
      </div>
    </header>
  );
}