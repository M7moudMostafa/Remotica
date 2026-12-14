import { useEffect } from 'react';
import { init } from '@noriginmedia/norigin-spatial-navigation';
import { useAppStore } from '@/store';

let spatialNavInitialized = false;

export function SpatialNavigationProvider({ children }) {
  const setInitialized = useAppStore((state) => state.setInitialized);

  useEffect(() => {
    if (!spatialNavInitialized) {
      init({
        debug: false,
        visualDebug: false,
        throttle: 60,
        throttleKeypresses: true,
        shouldFocusDOMNode: false,
      });
      spatialNavInitialized = true;
    }

    setInitialized(true);
  }, [setInitialized]);

  return <>{children}</>;
}
