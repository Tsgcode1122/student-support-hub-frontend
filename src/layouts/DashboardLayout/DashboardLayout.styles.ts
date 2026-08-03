import styled from "styled-components";

export const DashboardContainer = styled.div`
  --sidebar-width: 272px;
  --topbar-height: 72px;

  display: flex;
  min-height: 100vh;
  background: #f6f8fb;
  color: #172033;
`;

export const MainArea = styled.div`
  width: 100%;
  min-width: 0;
  min-height: 100vh;

  @media (min-width: 1024px) {
    width: calc(100% - var(--sidebar-width));
    margin-left: var(--sidebar-width);
  }
`;

export const MainContent = styled.main`
  width: 100%;
  min-height: calc(100vh - var(--topbar-height));
  padding: 24px 16px 40px;

  @media (min-width: 768px) {
    padding: 32px 28px 48px;
  }

  @media (min-width: 1024px) {
    padding: 36px 40px 56px;
  }

  @media (min-width: 1440px) {
    padding-right: 56px;
    padding-left: 56px;
  }
`;

export const MobileOverlay = styled.button`
  position: fixed;
  inset: 0;
  z-index: 80;

  width: 100%;
  height: 100%;

  padding: 0;
  border: 0;
  background: rgb(15 23 42 / 48%);
  cursor: pointer;

  @media (min-width: 1024px) {
    display: none;
  }
`;