import styled from "styled-components";
import { Link } from "react-router-dom";

interface SidebarContainerProps {
  $isOpen: boolean;
}

export const SidebarContainer = styled.aside<SidebarContainerProps>`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 100;

  display: flex;
  flex-direction: column;

  width: var(--sidebar-width);
  max-width: 86vw;
  min-height: 100vh;

  background: #102a43;
  color: #ffffff;
  box-shadow: 12px 0 32px rgb(15 23 42 / 14%);

  transform: translateX(
    ${({ $isOpen }) => ($isOpen ? "0" : "-105%")}
  );

  transition: transform 220ms ease;

  @media (min-width: 1024px) {
    transform: translateX(0);
    box-shadow: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const SidebarHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;

  min-height: 92px;
  padding: 22px 18px;
  border-bottom: 1px solid rgb(255 255 255 / 12%);
`;

export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 11px;

  min-width: 0;
  color: inherit;
  text-decoration: none;

  &:focus-visible {
    border-radius: 8px;
    outline: 3px solid #8dc8ff;
    outline-offset: 4px;
  }
`;

export const BrandIcon = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 40px;
  height: 40px;

  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: 11px;
  background: #ffffff;
  color: #174f86;

  svg {
    width: 23px;
    height: 23px;
  }
`;

export const BrandName = styled.span`
  display: block;
  overflow: hidden;

  max-width: 170px;

  font-size: 15px;
  font-weight: 700;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const CollegeName = styled.span`
  display: block;
  margin-top: 3px;

  color: #bed3e5;
  font-size: 11px;
  line-height: 1.35;
`;

export const CloseButton = styled.button`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 36px;
  height: 36px;

  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #ffffff;
  cursor: pointer;

  svg {
    width: 24px;
    height: 24px;
  }

  &:hover {
    background: rgb(255 255 255 / 10%);
  }

  &:focus-visible {
    outline: 3px solid #8dc8ff;
    outline-offset: 2px;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const Navigation = styled.nav`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 5px;

  overflow-y: auto;
  padding: 22px 14px;
`;

export const NavigationLabel = styled.p`
  margin: 0 10px 10px;
  color: #9ebbd2;

  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
`;

export const NavigationLink = styled.a`
  position: relative;

  display: flex;
  align-items: center;
  gap: 13px;

  min-height: 46px;
  padding: 10px 13px;

  border-radius: 9px;
  color: #dbe8f3;

  font-size: 14px;
  font-weight: 500;
  text-decoration: none;

  transition:
    background-color 160ms ease,
    color 160ms ease;

  svg {
    flex-shrink: 0;
    width: 21px;
    height: 21px;
  }

  &:hover {
    background: rgb(255 255 255 / 8%);
    color: #ffffff;
  }

  &.active {
    background: #ffffff;
    color: #174f86;
    font-weight: 700;
  }

  &.active::before {
    position: absolute;
    top: 11px;
    bottom: 11px;
    left: -14px;

    width: 4px;
    border-radius: 0 4px 4px 0;
    background: #f5b335;

    content: "";
  }

  &:focus-visible {
    outline: 3px solid #8dc8ff;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const SidebarFooter = styled.div`
  display: grid;
  gap: 12px;

  padding: 16px 14px 20px;
  border-top: 1px solid rgb(255 255 255 / 12%);
`;

export const HelpCard = styled.div`
  display: flex;
  gap: 11px;

  padding: 14px;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 10px;
  background: rgb(255 255 255 / 6%);
`;

export const HelpIcon = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 31px;
  height: 31px;

  border-radius: 8px;
  background: rgb(255 255 255 / 10%);

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const HelpCardContent = styled.div`
  display: grid;
  gap: 3px;

  strong {
    font-size: 13px;
  }

  span {
    color: #b7cee0;
    font-size: 11px;
    line-height: 1.4;
  }

  a {
    width: fit-content;
    margin-top: 3px;
    color: #ffffff;

    font-size: 12px;
    font-weight: 700;
    text-underline-offset: 3px;

    &:focus-visible {
      border-radius: 3px;
      outline: 3px solid #8dc8ff;
      outline-offset: 2px;
    }
  }
`;

export const LogoutButton = styled.button`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  min-height: 44px;
  padding: 10px 13px;

  border: 0;
  border-radius: 9px;
  background: transparent;
  color: #dbe8f3;

  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  svg {
    width: 21px;
    height: 21px;
  }

  &:hover {
    background: rgb(255 255 255 / 8%);
    color: #ffffff;
  }

  &:focus-visible {
    outline: 3px solid #8dc8ff;
    outline-offset: 2px;
  }
`;