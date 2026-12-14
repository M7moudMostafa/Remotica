import { useTVFocus } from "@/hooks";
import {
  Film,
  House,
  LayoutGrid,
  Plus,
  Search,
  Settings,
  TvMinimal,
} from "lucide-react";
import styled, { css, keyframes } from "styled-components";

const focusPop = keyframes`
  0% {
    box-shadow:
      0 0 0 0 rgba(139, 92, 246, 0.65),
      0 8px 24px -4px rgba(139, 92, 246, 0.45),
      0 12px 28px -6px rgba(0, 0, 0, 0.65);
  }
  100% {
    box-shadow: var(--shadow-focus-accent);
  }
`;

const NavButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: ${({ $expanded }) => ($expanded ? "flex-start" : "center")};
  gap: ${({ $expanded }) => ($expanded ? "1.25rem" : "0")};
  width: 100%;
  border-radius: var(--radius-md);
  padding: 0.65rem 1rem;
  cursor: pointer;
  color: ${({ $active, $focused }) =>
    $focused
      ? "var(--color-fg-primary)"
      : $active
        ? "var(--color-fg-primary)"
        : "var(--color-fg-secondary)"};
  background-color: ${({ $active }) =>
    $active ? "rgba(139, 92, 246, 0.16)" : "transparent"};
  border: 1px solid
    ${({ $active }) =>
      $active ? "rgba(139, 92, 246, 0.35)" : "transparent"};
  will-change: transform, box-shadow;
  transition:
    transform var(--duration-normal) var(--ease-tv),
    background-color var(--duration-fast) var(--ease-tv),
    box-shadow var(--duration-normal) var(--ease-tv),
    border-color var(--duration-fast) var(--ease-tv),
    color var(--duration-fast) var(--ease-tv);

  svg {
    flex-shrink: 0;
    transition: transform var(--duration-normal) var(--ease-tv);
  }

  ${({ $focused, $expanded }) =>
    $focused &&
    css`
      z-index: var(--z-focused);
      transform: ${$expanded ? "translateX(4px) scale(1.04)" : "scale(1.08)"};
      background-color: var(--color-focus);
      border-color: rgba(221, 214, 254, 0.55);
      box-shadow: var(--shadow-focus-accent);
      animation: ${focusPop} 240ms var(--ease-tv);

      svg {
        transform: scale(1.1);
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none;
    transform: none;
  }
`;

const NavLabel = styled.span`
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  width: ${({ $expanded }) => ($expanded ? "auto" : "0")};
  transition:
    opacity var(--duration-normal) var(--ease-tv),
    transform var(--duration-normal) var(--ease-tv);
  transform: ${({ $expanded }) =>
    $expanded ? "translateX(0)" : "translateX(-6px)"};
`;

const NAV_ICONS = {
  home: House,
  movies: Film,
  tv_shows: TvMinimal,
  categories: LayoutGrid,
  my_list: Plus,
  search: Search,
  settings: Settings,
};

const SidebarItem = ({ item, isActive, expanded, onSelect }) => {
  const Icon = NAV_ICONS[item.iconName];

  const { ref, focused } = useTVFocus({
    focusKey: item.focusKey,
    section: "sidebar",
    onEnterPress: () => onSelect(item.path),
  });

  return (
    <NavButton
      ref={ref}
      type="button"
      $active={isActive}
      $focused={focused}
      $expanded={expanded}
      onClick={() => onSelect(item.path)}
      aria-current={isActive ? "page" : undefined}
    >
      <Icon size={24} strokeWidth={2} />
      <NavLabel $expanded={expanded}>{item?.label}</NavLabel>
    </NavButton>
  );
};

export default SidebarItem;
