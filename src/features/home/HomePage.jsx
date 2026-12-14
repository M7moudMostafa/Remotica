import { FocusContext } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { useTVFocus } from '@/hooks';
import { FOCUS_KEYS } from '@/utils';

const PageHeading = styled.h1`
  font-size: var(--text-2xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function HomePage() {
  const { ref, focusKey } = useTVFocus({
    focusKey: FOCUS_KEYS.HOME_PAGE,
    section: 'content',
    trackChildren: true,
    saveLastFocusedChild: true,
  });

  return (
    <FocusContext.Provider value={focusKey}>
      <section ref={ref} className="tv-safe-area">
        <PageHeading>Home</PageHeading>
      </section>
    </FocusContext.Provider>
  );
}

export default HomePage;
