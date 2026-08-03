import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Sidebar from "../../components/Sidebar/Sidebar";
import Topbar from "../../components/Topbar/Topbar";

import type { UserRole } from "../../types/navigation";

import {
  DashboardContainer,
  MainArea,
  MainContent,
  MobileOverlay,
} from "./DashboardLayout.styles";

const getStoredRole = (): UserRole => {
  const storedRole = localStorage.getItem("demoRole");

  if (
    storedRole === "student" ||
    storedRole === "staff" ||
    storedRole === "admin"
  ) {
    return storedRole;
  }

  return "student";
};

export default function DashboardLayout() {
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] =
    useState<boolean>(false);

  const [userRole] = useState<UserRole>(getStoredRole);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscapeKey,
      );
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  const openSidebar = (): void => {
    setIsSidebarOpen(true);
  };

  const closeSidebar = (): void => {
    setIsSidebarOpen(false);
  };

  return (
    <DashboardContainer>
      <Sidebar
        role={userRole}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {isSidebarOpen && (
        <MobileOverlay
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
        />
      )}

      <MainArea>
        <Topbar
          role={userRole}
          onMenuClick={openSidebar}
        />

        <MainContent>
          <Outlet />
        </MainContent>
      </MainArea>
    </DashboardContainer>
  );
}