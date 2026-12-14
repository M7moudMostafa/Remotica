import { memo, useCallback } from 'react';
import styled from 'styled-components';
import { Film, Star } from 'lucide-react';
import { useTVFocus } from '@/hooks';
import { cn, formatRating, formatYearRange } from '@/utils';

const CardRoot = styled.article`
  position: relative;
  flex-shrink: 0;
  width: 12.5rem;
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ $focused, theme }) => ($focused ? theme.colors.focus : theme.colors.borderSubtle)};
  cursor: pointer;
`;

const PosterBox = styled.div`
  position: relative;
  aspect-ratio: 2 / 3;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.surfaceElevated};
  overflow: hidden;
`;

const PosterImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const FallbackPoster = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  height: 100%;
  padding: 1rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const RatingBadge = styled.div`
  position: absolute;
  top: 0.625rem;
  right: 0.625rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background-color: rgba(8, 10, 15, 0.85);
  padding: 0.125rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.secondary};
  backdrop-filter: blur(4px);
`;

const BottomFade = styled.div`
  pointer-events: none;
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 6rem;
  background: linear-gradient(to top, var(--color-bg-canvas), rgba(8, 10, 15, 0.75), transparent);
`;

const CardMeta = styled.div`
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 0.75rem;
`;

const CardTitle = styled.h3`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const CardYear = styled.p`
  margin-top: 0.125rem;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const MediaCard = memo(function MediaCard({
  title,
  focusKey,
  section = 'content',
  onSelect,
  onFocusItem,
  className,
}) {
  const handleEnter = useCallback(() => {
    onSelect(title);
  }, [onSelect, title]);

  const handleFocus = useCallback(() => {
    onFocusItem?.(title);
  }, [onFocusItem, title]);

  const { ref, focused } = useTVFocus({
    focusKey,
    section,
    scrollIntoViewOnFocus: true,
    onEnterPress: handleEnter,
    onFocus: handleFocus,
  });

  const yearLabel = formatYearRange(title.startYear, title.endYear);
  const ratingValue = title.rating?.aggregateRating;

  return (
    <CardRoot
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={title.primaryTitle}
      onClick={handleEnter}
      $focused={focused}
      className={cn('tv-focusable', focused && 'tv-focused tv-focused-scale', className)}
    >
      <PosterBox>
        {title.primaryImage?.url ? (
          <PosterImage src={title.primaryImage.url} alt={title.primaryTitle} loading="lazy" />
        ) : (
          <FallbackPoster>
            <Film size={40} opacity={0.5} />
            <span>{title.primaryTitle}</span>
          </FallbackPoster>
        )}

        {typeof ratingValue === 'number' && (
          <RatingBadge>
            <Star size={14} fill="currentColor" />
            <span>{formatRating(ratingValue)}</span>
          </RatingBadge>
        )}

        <BottomFade />

        <CardMeta>
          <CardTitle>{title.primaryTitle}</CardTitle>
          {yearLabel && <CardYear>{yearLabel}</CardYear>}
        </CardMeta>
      </PosterBox>
    </CardRoot>
  );
});
