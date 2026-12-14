import styled, { css } from 'styled-components';
import { useTVFocus } from '@/hooks';
import { cn } from '@/utils';

const VARIANT_STYLES = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.textPrimary};
    &:hover {
      background-color: ${({ theme }) => theme.colors.primaryHover};
    }
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
    color: ${({ theme }) => theme.colors.textPrimary};
    border: 1px solid ${({ theme }) => theme.colors.borderDefault};
    &:hover {
      background-color: ${({ theme }) => theme.colors.surfaceHover};
    }
  `,
  ghost: css`
    background-color: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    &:hover {
      background-color: ${({ theme }) => theme.colors.surfaceElevated};
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  `,
  icon: css`
    background-color: rgba(25, 32, 46, 0.8);
    color: ${({ theme }) => theme.colors.textPrimary};
    border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  `,
};

const SIZE_STYLES = {
  sm: css`
    padding: 0.5rem 1rem;
    font-size: var(--text-sm);
    border-radius: ${({ theme }) => theme.radii.md};
    gap: 0.5rem;
  `,
  md: css`
    padding: 0.75rem 1.5rem;
    font-size: var(--text-base);
    border-radius: ${({ theme }) => theme.radii.lg};
    gap: 0.625rem;
  `,
  lg: css`
    padding: 1rem 2rem;
    font-size: var(--text-lg);
    border-radius: ${({ theme }) => theme.radii.xl};
    gap: 0.75rem;
  `,
};

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  user-select: none;
  ${({ $variant }) => VARIANT_STYLES[$variant] || VARIANT_STYLES.secondary}
  ${({ $size }) => SIZE_STYLES[$size] || SIZE_STYLES.md}
`;

export function FocusableButton({
  focusKey,
  section,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  active = false,
  onSelect,
  onFocus,
  className,
  children,
  ariaLabel,
}) {
  const { ref, focused } = useTVFocus({
    focusKey,
    section,
    focusable: !disabled,
    onEnterPress: () => {
      if (!disabled) onSelect?.();
    },
    onFocus: () => {
      onFocus?.();
    },
  });

  return (
    <StyledButton
      ref={ref}
      type="button"
      $variant={variant}
      $size={size}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={() => {
        if (!disabled) onSelect?.();
      }}
      className={cn(
        'tv-focusable',
        active && 'tv-active',
        focused && 'tv-focused tv-focused-scale',
        disabled && 'tv-disabled',
        className,
      )}
    >
      {children}
    </StyledButton>
  );
}
