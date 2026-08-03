import { NavLink, useNavigate } from "react-router-dom";

import {
  HiOutlineArrowLeftOnRectangle,
  HiOutlineQuestionMarkCircle,
  HiOutlineXMark,
} from "react-icons/hi2";

import { MdOutlineSupportAgent } from "react-icons/md";

import { navigationByRole } from "../../config/navigation";

import type { UserRole } from "../../types/navigation";

import {
  Brand,
  BrandIcon,
  BrandName,
  CloseButton,
  CollegeName,
  HelpCard,
  HelpCardContent,
  HelpIcon,
  LogoutButton,
  Navigation,
  NavigationLabel,
  NavigationLink,
  SidebarContainer,
  SidebarFooter,
  SidebarHeader,
} from "./Sidebar.styles";

interface SidebarProps {
  role: UserRole;
  isOpen: boolean;
  onClose: () => void;
}

const roleLabels: Record<UserRole, string> = {
  student: "Student Portal",
  staff: "Staff Portal",
  admin: "Administrator Portal",
};

export default function Sidebar({
  role,
  isOpen,
  onClose,
}: SidebarProps) {
  const navigate = useNavigate();

  const navigationItems = navigationByRole[role];

  const handleLogout = (): void => {
    localStorage.removeItem("demoRole");
    localStorage.removeItem("demoUserName");

    navigate("/");
  };

  return (
    <SidebarContainer
      $isOpen={isOpen}
      aria-label="Main navigation"
    >
      <SidebarHeader>
        <Brand to={`/${role}/dashboard`} onClick={onClose}>
          <BrandIcon aria-hidden="true">
            <MdOutlineSupportAgent />
          </BrandIcon>

          <div>
            <BrandName>Student Support Hub</BrandName>
            <CollegeName>
              Ridgeline Community College
            </CollegeName>
          </div>
        </Brand>

        <CloseButton
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
        >
          <HiOutlineXMark aria-hidden="true" />
        </CloseButton>
      </SidebarHeader>

      <Navigation>
        <NavigationLabel>{roleLabels[role]}</NavigationLabel>

        {navigationItems.map((item) => (
          <NavigationLink
            key={item.path}
            as={NavLink}
            to={item.path}
            onClick={onClose}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavigationLink>
        ))}
      </Navigation>

      <SidebarFooter>
        <HelpCard>
          <HelpIcon aria-hidden="true">
            <HiOutlineQuestionMarkCircle />
          </HelpIcon>

          <HelpCardContent>
            <strong>Need help?</strong>
            <span>Contact the IT Help Desk</span>
            <a href="mailto:helpdesk@ridgeline.edu">
              Get support
            </a>
          </HelpCardContent>
        </HelpCard>

        <LogoutButton
          type="button"
          onClick={handleLogout}
        >
          <HiOutlineArrowLeftOnRectangle
            aria-hidden="true"
          />
          <span>Sign out</span>
        </LogoutButton>
      </SidebarFooter>
    </SidebarContainer>
  );
}