import { useEffect } from 'react';
import { init } from '@noriginmedia/norigin-spatial-navigation';
import { useAppStore } from '@/store';

// Initialize spatial navigation synchronously before React mounts children,
// so child useEffect hooks (like Sidebar's focusSelf) run after init() in production builds.
if (typeof window !== 'undefined') {
  init({
    debug: false,
    visualDebug: false,
    throttle: 60,
    throttleKeypresses: true,
    shouldFocusDOMNode: false,
  });
}

export function SpatialNavigationProvider({ children }) {
  const setInitialized = useAppStore((state) => state.setInitialized);

  useEffect(() => {
    setInitialized(true);
  }, [setInitialized]);

  return <>{children}</>;
}
