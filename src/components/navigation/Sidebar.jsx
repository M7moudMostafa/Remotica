import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useTVFocus } from "@/hooks";
import { useNavigationStore } from "@/store";
import { FOCUS_KEYS, NAV_ITEMS } from "@/utils";
import SidebarItem from "./SidebarItem";
import Logo from "../../assets/logo.png";
import { BOTTOM_NAV_ITEMS } from "@/utils/constants";
import { FocusContext } from "@noriginmedia/norigin-spatial-navigation";

/* ---------- Layout ---------- */

const SidebarAside = styled.aside`
  position: relative;
  z-index: ${({ theme }) => theme.zIndex.sidebar};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-shrink: 0;
  height: 100%;
  width: ${({ $expanded }) =>
    $expanded ? "var(--tv-sidebar-expanded)" : "var(--tv-sidebar-collapsed)"};
  padding: 2rem 0.75rem;
  border-right: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  background-color: rgba(17, 21, 31, 0.95);
  backdrop-filter: blur(20px);
  transition: width 200ms ease-out;
`;

/* Header + top nav share one column container */
const TopGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  min-width: 0;
`;

/* ---------- Header (logo + title + description) ---------- */

const Header = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  overflow: hidden;
`;

const LogoImage = styled.img`
  flex-shrink: 0;
  width: 3rem;
  height: 3rem;
  object-fit: contain;
`;

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  white-space: nowrap;
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  pointer-events: none;
  transition: opacity 200ms ease-out;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Description = styled.p`
  margin: 0;
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ---------- Navigation ---------- */

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const BottomNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

/* ---------- Component ---------- */

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isSidebarExpanded = useNavigationStore(
    (state) => state.isSidebarExpanded,
  );
  const setSidebarExpanded = useNavigationStore(
    (state) => state.setSidebarExpanded,
  );

  const { ref, hasFocusedChild, focusKey, focusSelf } = useTVFocus({
    focusKey: FOCUS_KEYS.SIDEBAR,
    isFocusBoundary: true,
    focusBoundaryDirections: ["up", "down"],
    trackChildren: true,
    saveLastFocusedChild: true,
    preferredChildFocusKey: FOCUS_KEYS.NAV_HOME,
  });

  useEffect(() => {
    focusSelf();
  }, [focusSelf]);

  useEffect(() => {
    setSidebarExpanded(hasFocusedChild);
  }, [hasFocusedChild, setSidebarExpanded]);

  const handleNavigate = (path) => {
    if (location.pathname !== path) {
      navigate(path);
    }
  };

  const isItemActive = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  const renderItem = (item) => (
    <SidebarItem
      key={item.id}
      item={item}
      isActive={isItemActive(item.path)}
      expanded={isSidebarExpanded}
      onSelect={handleNavigate}
    />
  );

  return (
    <FocusContext.Provider value={focusKey}>
      <SidebarAside
        ref={ref}
        aria-label="Primary navigation"
        $expanded={isSidebarExpanded}
      >
        <TopGroup>
          <Header>
            <LogoImage src={Logo} alt="Remotica" />
            <TitleSection
              $expanded={isSidebarExpanded}
              aria-hidden={!isSidebarExpanded}
            >
              <Title>REMOTICA</Title>
              <Description>Discover, Explore, Experience</Description>
            </TitleSection>
          </Header>

          <NavList>{NAV_ITEMS.map(renderItem)}</NavList>
        </TopGroup>

        <BottomNav>{BOTTOM_NAV_ITEMS.map(renderItem)}</BottomNav>
      </SidebarAside>
    </FocusContext.Provider>
  );
}