import { FocusContext } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { useTVFocus } from '@/hooks';
import { FOCUS_KEYS } from '@/utils';

const PageHeading = styled.h1`
  font-size: var(--text-2xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function MoviesPage() {
  const { ref, focusKey } = useTVFocus({
    focusKey: FOCUS_KEYS.MOVIES_PAGE,
    section: 'content',
    trackChildren: true,
    saveLastFocusedChild: true,
  });

  return (
    <FocusContext.Provider value={focusKey}>
      <section ref={ref} className="tv-safe-area">
        <PageHeading>Movies</PageHeading>
      </section>
    </FocusContext.Provider>
  );
}

export default MoviesPage;
