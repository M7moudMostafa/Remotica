import { FocusContext } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { useTVFocus } from '@/hooks';
import { MediaCard } from './MediaCard';

const RailSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const RailHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 0.25rem;
`;

const RailTitle = styled.h2`
  font-size: var(--text-xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RailCount = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const RailTrack = styled.div`
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  padding: 1rem 0.5rem;
`;

export function MediaRail({ id, title, items, onSelectTitle, onFocusTitle }) {
  const { ref, focusKey } = useTVFocus({
    focusKey: `RAIL_${id}`,
    section: 'content',
    trackChildren: true,
    saveLastFocusedChild: true,
  });

  if (items.length === 0) {
    return null;
  }

  return (
    <FocusContext.Provider value={focusKey}>
      <RailSection ref={ref} aria-label={title}>
        <RailHeader>
          <RailTitle>{title}</RailTitle>
          <RailCount>{items.length} titles</RailCount>
        </RailHeader>

        <RailTrack className="tv-scroll-hidden">
          {items.map((item) => (
            <MediaCard
              key={`${id}-${item.id}`}
              title={item}
              focusKey={`CARD_${id}_${item.id}`}
              onSelect={onSelectTitle}
              onFocusItem={onFocusTitle}
            />
          ))}
        </RailTrack>
      </RailSection>
    </FocusContext.Provider>
  );
}
