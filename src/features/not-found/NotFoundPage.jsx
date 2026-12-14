import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FocusableButton } from '@/components';
import { ROUTES } from '@/utils';

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1rem;
  min-height: 70vh;
`;

const Heading = styled.h1`
  font-size: var(--text-3xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Description = styled.p`
  font-size: var(--text-base);
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Wrapper className="tv-safe-area">
      <Heading>Page Not Found</Heading>
      <Description>The requested screen could not be found.</Description>
      <FocusableButton
        focusKey="NOT_FOUND_HOME_BTN"
        variant="primary"
        onSelect={() => navigate(ROUTES.HOME)}
      >
        Back to Home
      </FocusableButton>
    </Wrapper>
  );
}

export default NotFoundPage;
