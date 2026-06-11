import type { MenuItemData, Situation, Category, PriceLevel } from '../data/menuData';

export interface SituationFilters {
  situation: Situation | null;
  priceLevel: PriceLevel | null;
  category: Category | null;
  spicy: boolean | null;   // null = 상관없음, true = 가능, false = 불가
  healthy: boolean | null; // null = 상관없음, true = 건강식 선호
}

/** Fisher-Yates shuffle */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 공통 필터 적용
 */
export function filterMenus(
  items: MenuItemData[],
  filters: SituationFilters,
  excludedIds: number[],
): MenuItemData[] {
  return items.filter(item => {
    if (excludedIds.includes(item.id)) return false;
    if (filters.situation && !item.situations.includes(filters.situation)) return false;
    if (filters.priceLevel && item.priceLevel !== filters.priceLevel) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.spicy === false && item.spicy) return false;
    if (filters.healthy === true && !item.healthy) return false;
    return true;
  });
}

/**
 * 상황 맞춤 추천: 최근 기록을 고려해 N개 반환
 */
export function getSituationRecommendations(
  items: MenuItemData[],
  filters: SituationFilters,
  excludedIds: number[],
  recentIds: number[],
  count = 3,
): MenuItemData[] {
  const filtered = filterMenus(items, filters, excludedIds);
  if (filtered.length === 0) return [];

  // 최근 먹은 항목 우선 제외
  const nonRecent = filtered.filter(item => !recentIds.includes(item.id));
  const pool = nonRecent.length >= count ? nonRecent : filtered;

  return shuffle(pool).slice(0, count);
}

/**
 * 랜덤 룰렛 추천: 제외 + 최근 기록 고려해 1개 반환
 */
export function getRouletteMenu(
  items: MenuItemData[],
  excludedIds: number[],
  recentIds: number[],
): MenuItemData | null {
  const available = items.filter(item => !excludedIds.includes(item.id));
  if (available.length === 0) return null;

  const nonRecent = available.filter(item => !recentIds.includes(item.id));
  const pool = nonRecent.length > 0 ? nonRecent : available;

  return pool[Math.floor(Math.random() * pool.length)];
}

/** 상대 시간 표시 */
export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const min = Math.floor(diff / 60000);
  if (min < 1) return '방금 전';
  if (min < 60) return `${min}분 전`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}시간 전`;
  return `${Math.floor(hr / 24)}일 전`;
}
