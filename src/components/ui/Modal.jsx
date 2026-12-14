import { FocusContext } from '@noriginmedia/norigin-spatial-navigation';
import styled from 'styled-components';
import { X } from 'lucide-react';
import { useFocusTrap, useRemoteControl } from '@/hooks';
import { FOCUS_KEYS } from '@/utils';
import { FocusableButton } from './FocusableButton';

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: ${({ theme }) => theme.colors.overlay};
  backdrop-filter: blur(12px);
`;

const DialogCard = styled.div`
  width: 100%;
  max-width: 42rem;
  padding: 2rem;
  border-radius: ${({ theme }) => theme.radii.xl};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background-color: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.75);
`;

const DialogHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const DialogTitle = styled.h2`
  font-size: var(--text-xl);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function Modal({
  isOpen,
  title,
  onClose,
  initialFocusKey = 'MODAL_CLOSE_BTN',
  children,
}) {
  const { ref, focusKey } = useFocusTrap({
    trapId: FOCUS_KEYS.MODAL_ROOT,
    active: isOpen,
    initialFocusKey,
  });

  useRemoteControl({
    enabled: isOpen,
    onBack: onClose,
  });

  if (!isOpen) return null;

  return (
    <FocusContext.Provider value={focusKey}>
      <Backdrop ref={ref} role="dialog" aria-modal="true" aria-label={title}>
        <DialogCard>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <FocusableButton
              focusKey="MODAL_CLOSE_BTN"
              section="modal"
              variant="icon"
              size="sm"
              ariaLabel="Close dialog"
              onSelect={onClose}
            >
              <X size={20} />
            </FocusableButton>
          </DialogHeader>
          <div>{children}</div>
        </DialogCard>
      </Backdrop>
    </FocusContext.Provider>
  );
}
