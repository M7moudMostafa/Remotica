import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding-block: 3rem;
`;

const Ring = styled.div`
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  border: 4px solid ${({ theme }) => theme.colors.borderDefault};
  border-top-color: ${({ theme }) => theme.colors.primary};
  animation: ${spin} 0.8s linear infinite;
`;

const Label = styled.span`
  font-size: var(--text-sm);
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function Spinner({ label = 'Loading...', className }) {
  return (
    <Wrapper role="status" aria-live="polite" className={className}>
      <Ring />
      <Label>{label}</Label>
    </Wrapper>
  );
}
