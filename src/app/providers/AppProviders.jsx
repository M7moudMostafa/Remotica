import { Component } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { theme } from '@/styles/theme';
import { SpatialNavigationProvider } from './SpatialNavigationProvider';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;
`;

const ErrorHeading = styled.h1`
  font-size: var(--text-2xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ErrorMessage = styled.p`
  max-width: 32rem;
  font-size: var(--text-base);
  color: ${({ theme }) => theme.colors.textSecondary};
`;

class AppErrorBoundary extends Component {
  state = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('Remotica ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer className="tv-viewport tv-safe-area">
          <ErrorHeading>Something went wrong</ErrorHeading>
          <ErrorMessage>{this.state.message}</ErrorMessage>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export function AppProviders({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <AppErrorBoundary>
        <SpatialNavigationProvider>{children}</SpatialNavigationProvider>
      </AppErrorBoundary>
    </ThemeProvider>
  );
}
