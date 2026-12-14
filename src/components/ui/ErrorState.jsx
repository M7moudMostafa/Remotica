import styled from 'styled-components';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { FocusableButton } from './FocusableButton';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  max-width: 32rem;
  margin: 3rem auto;
  padding: 2.5rem;
  border-radius: ${({ theme }) => theme.radii.xl};
  border: 1px solid ${({ theme }) => theme.colors.borderDefault};
  background-color: ${({ theme }) => theme.colors.surface};
  text-align: center;
`;

const IconWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 9999px;
  background-color: rgba(229, 9, 20, 0.15);
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.h2`
  font-size: var(--text-xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Message = styled.p`
  font-size: var(--text-sm);
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function ErrorState({
  title = 'Something went wrong',
  message,
  onRetry,
  retryFocusKey = 'ERROR_RETRY_BTN',
}) {
  return (
    <Container>
      <IconWrap>
        <AlertTriangle size={28} />
      </IconWrap>
      <div>
        <Title>{title}</Title>
        <Message>{message}</Message>
      </div>
      {onRetry && (
        <FocusableButton
          focusKey={retryFocusKey}
          variant="primary"
          size="md"
          onSelect={onRetry}
        >
          <RotateCcw size={16} />
          <span>Try Again</span>
        </FocusableButton>
      )}
    </Container>
  );
}
