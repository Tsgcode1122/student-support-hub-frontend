import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  HiOutlineBell,
  HiOutlineChevronDown,
  HiOutlineMagnifyingGlass,
  HiOutlineBars3,
  HiOutlineUserCircle,
  HiOutlineCog6Tooth,
  HiOutlineArrowLeftOnRectangle,
} from "react-icons/hi2";

import type { UserRole } from "../../types/navigation";

import {
  Avatar,
  AvatarText,
  IconButton,
  MenuButton,
  NotificationBadge,
  ProfileButton,
  ProfileDetails,
  ProfileMenu,
  ProfileMenuButton,
  ProfileMenuLink,
  SearchContainer,
  SearchInput,
  TopbarActions,
  TopbarContainer,
  TopbarContent,
} from "./Topbar.styles";

interface TopbarProps {
  role: UserRole;
  onMenuClick: () => void;
}

interface UserInformation {
  name: string;
  email: string;
}

const defaultUsers: Record<UserRole, UserInformation> = {
  student: {
    name: "Maria Santos",
    email: "maria.santos@ridgeline.edu",
  },
  staff: {
    name: "Dr. P. Nguyen",
    email: "p.nguyen@ridgeline.edu",
  },
  admin: {
    name: "Jennifer Park",
    email: "jennifer.park@ridgeline.edu",
  },
};

const notificationPaths: Record<UserRole, string> = {
  student: "/student/notifications",
  staff: "/staff/notifications",
  admin: "/admin/notifications",
};

export default function Topbar({
  role,
  onMenuClick,
}: TopbarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const [isProfileMenuOpen, setIsProfileMenuOpen] =
    useState<boolean>(false);

  const user = useMemo(() => {
    const storedName = localStorage.getItem("demoUserName");

    return {
      ...defaultUsers[role],
      name: storedName || defaultUsers[role].name,
    };
  }, [role]);

  const initials = user.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleSearch = (
    event: React.FormEvent<HTMLFormElement>,
  ): void => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const searchQuery = String(formData.get("search") || "").trim();

    if (!searchQuery) {
      return;
    }

    navigate(
      `/${role}/cases?search=${encodeURIComponent(searchQuery)}`,
    );
  };

  const handleLogout = (): void => {
    localStorage.removeItem("demoRole");
    localStorage.removeItem("demoUserName");

    navigate("/");
  };

  return (
    <TopbarContainer>
      <TopbarContent>
        <MenuButton
          type="button"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
        >
          <HiOutlineBars3 aria-hidden="true" />
        </MenuButton>

        <SearchContainer
          role="search"
          onSubmit={handleSearch}
        >
          <HiOutlineMagnifyingGlass aria-hidden="true" />

          <SearchInput
            type="search"
            name="search"
            placeholder="Search cases, students, or departments"
            aria-label="Search"
          />
        </SearchContainer>

        <TopbarActions>
          <IconButton
            type="button"
            aria-label="View notifications"
            onClick={() =>
              navigate(notificationPaths[role])
            }
          >
            <HiOutlineBell aria-hidden="true" />
            <NotificationBadge aria-label="3 unread notifications">
              3
            </NotificationBadge>
          </IconButton>

          <div>
            <ProfileButton
              type="button"
              aria-haspopup="menu"
              aria-expanded={isProfileMenuOpen}
              onClick={() =>
                setIsProfileMenuOpen((current) => !current)
              }
            >
              <Avatar aria-hidden="true">
                <AvatarText>{initials}</AvatarText>
              </Avatar>

              <ProfileDetails>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </ProfileDetails>

              <HiOutlineChevronDown aria-hidden="true" />
            </ProfileButton>

            {isProfileMenuOpen && (
              <ProfileMenu role="menu">
                <ProfileMenuLink
                  to={`/${role}/profile`}
                  role="menuitem"
                  onClick={() =>
                    setIsProfileMenuOpen(false)
                  }
                >
                  <HiOutlineUserCircle aria-hidden="true" />
                  My profile
                </ProfileMenuLink>

                <ProfileMenuLink
                  to={`/${role}/settings`}
                  role="menuitem"
                  onClick={() =>
                    setIsProfileMenuOpen(false)
                  }
                >
                  <HiOutlineCog6Tooth aria-hidden="true" />
                  Settings
                </ProfileMenuLink>

                <ProfileMenuButton
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                >
                  <HiOutlineArrowLeftOnRectangle
                    aria-hidden="true"
                  />
                  Sign out
                </ProfileMenuButton>
              </ProfileMenu>
            )}
          </div>
        </TopbarActions>
      </TopbarContent>
    </TopbarContainer>
  );
}