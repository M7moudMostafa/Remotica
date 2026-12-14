import { useParams } from 'react-router-dom';
import { FocusContext } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { useTVFocus } from '@/hooks';
import { FOCUS_KEYS } from '@/utils';

const PageHeading = styled.h1`
  font-size: var(--text-2xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MetaText = styled.p`
  margin-top: 0.5rem;
  font-size: var(--text-sm);
  color: ${({ theme }) => theme.colors.textMuted};
`;

export function SeriesDetailsPage() {
  const { id } = useParams();
  const { ref, focusKey } = useTVFocus({
    focusKey: FOCUS_KEYS.DETAILS_PAGE,
    section: 'details',
    trackChildren: true,
    saveLastFocusedChild: true,
  });

  return (
    <FocusContext.Provider value={focusKey}>
      <section ref={ref} className="tv-safe-area">
        <PageHeading>Series Details</PageHeading>
        {id && <MetaText>ID: {id}</MetaText>}
      </section>
    </FocusContext.Provider>
  );
}

export default SeriesDetailsPage;
