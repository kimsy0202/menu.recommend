import { useState, useEffect } from 'react';
import type { MenuItemData } from '../data/menuData';
import { menuData } from '../data/menuData';
import { HomeScreen } from './components/HomeScreen';
import { SituationScreen } from './components/SituationScreen';
import { RouletteScreen } from './components/RouletteScreen';
import { ExcludeScreen } from './components/ExcludeScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { ResultScreen } from './components/ResultScreen';
import { getSituationRecommendations } from '../utils/recommendLogic';
import type { SituationFilters } from '../utils/recommendLogic';

export type Screen = 'home' | 'situation' | 'roulette' | 'exclude' | 'history' | 'result';
export type ResultSource = 'situation' | 'roulette';

export interface HistoryEntry {
  menu: MenuItemData;
  timestamp: number;
}

const EXCLUDED_KEY = 'menupick_excluded';
const HISTORY_KEY = 'menupick_history';

const defaultFilters: SituationFilters = {
  situation: null,
  priceLevel: null,
  category: null,
  spicy: null,
  healthy: null,
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [prevScreen, setPrevScreen] = useState<Screen>('home');
  const [filters, setFilters] = useState<SituationFilters>(defaultFilters);
  const [results, setResults] = useState<MenuItemData[]>([]);
  const [resultSource, setResultSource] = useState<ResultSource>('situation');
  const [excludedIds, setExcludedIds] = useState<number[]>(() =>
    loadFromStorage<number[]>(EXCLUDED_KEY, [])
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    loadFromStorage<HistoryEntry[]>(HISTORY_KEY, [])
  );

  const [excludeRecent, setExcludeRecent] = useState<boolean>(() =>
    loadFromStorage<boolean>('menupick_exclude_recent', false)
  );

  useEffect(() => {
    localStorage.setItem(EXCLUDED_KEY, JSON.stringify(excludedIds));
  }, [excludedIds]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('menupick_exclude_recent', JSON.stringify(excludeRecent));
  }, [excludeRecent]);

  const addToHistory = (items: MenuItemData[]) => {
    const newEntries: HistoryEntry[] = items.map(menu => ({
      menu,
      timestamp: Date.now(),
    }));
    setHistory(prev => [...newEntries, ...prev].slice(0, 50));
  };

  const recentHistoryIds = history.slice(0, 10).map(h => h.menu.id);

  const navigateTo = (s: Screen) => {
    setPrevScreen(screen);
    setScreen(s);
  };

  const handleSituationRecommend = () => {
    const effectiveExcluded = excludeRecent
      ? Array.from(new Set([...excludedIds, ...recentHistoryIds]))
      : excludedIds;
    const recommended = getSituationRecommendations(menuData, filters, effectiveExcluded, recentHistoryIds, 3);
    setResults(recommended);
    addToHistory(recommended);
    setResultSource('situation');
    setPrevScreen('situation');
    setScreen('result');
  };

  const handleRouletteResult = (item: MenuItemData) => {
    setResults([item]);
    addToHistory([item]);
    setResultSource('roulette');
    setPrevScreen('roulette');
    setScreen('result');
  };

  const toggleExclude = (id: number) => {
    setExcludedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const clearHistory = () => setHistory([]);

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return (
          <HomeScreen
            onNavigate={navigateTo}
            recentHistory={history.slice(0, 3)}
          />
        );
      case 'situation':
        return (
          <SituationScreen
            onBack={() => setScreen('home')}
            filters={filters}
            onFiltersChange={setFilters}
            onRecommend={handleSituationRecommend}
            excludedIds={excludedIds}
          />
        );
      case 'roulette':
        return (
          <RouletteScreen
            onBack={() => setScreen('home')}
            onResult={handleRouletteResult}
            excludedIds={excludedIds}
            recentHistoryIds={recentHistoryIds}
            excludeRecent={excludeRecent}
          />
        );
      case 'exclude':
        return (
          <ExcludeScreen
            onBack={() => setScreen('home')}
            excludedIds={excludedIds}
            onToggleExclude={toggleExclude}
            excludeRecent={excludeRecent}
            onToggleExcludeRecent={() => setExcludeRecent(!excludeRecent)}
            recentCount={recentHistoryIds.length}
          />
        );
      case 'history':
        return (
          <HistoryScreen
            onBack={() => setScreen('home')}
            history={history}
            onClearHistory={clearHistory}
          />
        );
      case 'result':
        return (
          <ResultScreen
            results={results}
            source={resultSource}
            filters={filters}
            onBack={() => setScreen(prevScreen)}
            onAgain={
              resultSource === 'roulette'
                ? () => setScreen('roulette')
                : handleSituationRecommend
            }
            onHome={() => setScreen('home')}
          />
        );
    }
  };

  return (
    <div className="bg-[#FFFCF0] size-full relative flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        {renderScreen()}
      </div>
    </div>
  );
}
