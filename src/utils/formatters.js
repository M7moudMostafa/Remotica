import { MEDIA_TYPES } from '@/types';

export function formatRuntime(seconds) {
  if (!seconds || seconds <= 0) return '';
  const totalMinutes = Math.round(seconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

export function formatRating(rating) {
  if (typeof rating !== 'number' || Number.isNaN(rating)) return 'N/A';
  return rating.toFixed(1);
}

export function formatYearRange(startYear, endYear) {
  if (!startYear) return '';
  if (endYear && endYear !== startYear) {
    return `${startYear}–${endYear}`;
  }
  return String(startYear);
}

export function formatVoteCount(count) {
  if (!count || count <= 0) return '';
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return String(count);
}

export function isSeriesTitle(title) {
  return (
    title.type === MEDIA_TYPES.TV_SERIES ||
    title.type === MEDIA_TYPES.TV_MINI_SERIES ||
    title.type === MEDIA_TYPES.TV_SHORT ||
    title.type === MEDIA_TYPES.TV_SPECIAL
  );
}
