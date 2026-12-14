import { AppProviders } from './providers/AppProviders';
import { AppRouter } from './router/routes';

export function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}

export default App;
