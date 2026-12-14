import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { setFocus } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { Sidebar } from '@/components';
import { useOnlineStatus, useRemoteControl } from '@/hooks';
import { useNavigationStore, useOverlayStore } from '@/store';
import { FOCUS_KEYS, ROUTES } from '@/utils';

const ViewportShell = styled.div`
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
`;

const MainContent = styled.main`
  position: relative;
  flex: 1;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
`;

const OfflineBanner = styled.div`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  background-color: ${({ theme }) => theme.colors.primary};
  padding: 0.5rem 1.5rem;
  text-align: center;
  font-size: var(--text-sm);
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function TVLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const isOnline = useOnlineStatus();
  const activeOverlay = useOverlayStore((state) => state.activeOverlay);
  const closeOverlay = useOverlayStore((state) => state.closeOverlay);
  const activeSection = useNavigationStore((state) => state.activeSection);

  useRemoteControl({
    enabled: activeOverlay === null,
    onBack: () => {
      if (activeOverlay !== null) {
        closeOverlay();
        return;
      }

      if (location.pathname !== ROUTES.HOME) {
        navigate(-1);
        return;
      }

      if (activeSection !== 'sidebar') {
        setFocus(FOCUS_KEYS.SIDEBAR);
      }
    },
    onHome: () => {
      if (location.pathname !== ROUTES.HOME) {
        navigate(ROUTES.HOME);
      }
      setFocus(FOCUS_KEYS.NAV_HOME);
    },
  });

  return (
    <ViewportShell className="tv-viewport">
      <Sidebar />

      <MainContent className="tv-scroll-hidden">
        {!isOnline && (
          <OfflineBanner role="alert">
            You are offline. Some titles may be unavailable until connection is restored.
          </OfflineBanner>
        )}

        <Outlet />
      </MainContent>
    </ViewportShell>
  );
}
