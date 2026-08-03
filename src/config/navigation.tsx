import {
  HiOutlineBell,
  HiOutlineBuildingOffice2,
  HiOutlineChartBar,
  HiOutlineClipboardDocumentList,
  HiOutlineHome,
  HiOutlineInboxStack,
  HiOutlinePlusCircle,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from "react-icons/hi2";

import type {
  NavigationItem,
  UserRole,
} from "../types/navigation";

export const navigationByRole: Record<
  UserRole,
  NavigationItem[]
> = {
  student: [
    {
      label: "Dashboard",
      path: "/student/dashboard",
      icon: <HiOutlineHome aria-hidden="true" />,
    },
    {
      label: "My Cases",
      path: "/student/cases",
      icon: (
        <HiOutlineClipboardDocumentList aria-hidden="true" />
      ),
    },
    {
      label: "Submit Request",
      path: "/student/cases/new",
      icon: <HiOutlinePlusCircle aria-hidden="true" />,
    },
    {
      label: "Notifications",
      path: "/student/notifications",
      icon: <HiOutlineBell aria-hidden="true" />,
    },
  ],

  staff: [
    {
      label: "Dashboard",
      path: "/staff/dashboard",
      icon: <HiOutlineHome aria-hidden="true" />,
    },
    {
      label: "Department Queue",
      path: "/staff/cases",
      icon: <HiOutlineInboxStack aria-hidden="true" />,
    },
    {
      label: "Assigned to Me",
      path: "/staff/assigned",
      icon: (
        <HiOutlineClipboardDocumentList aria-hidden="true" />
      ),
    },
    {
      label: "Students",
      path: "/staff/students",
      icon: <HiOutlineUserGroup aria-hidden="true" />,
    },
    {
      label: "Notifications",
      path: "/staff/notifications",
      icon: <HiOutlineBell aria-hidden="true" />,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: <HiOutlineHome aria-hidden="true" />,
    },
    {
      label: "All Cases",
      path: "/admin/cases",
      icon: (
        <HiOutlineClipboardDocumentList aria-hidden="true" />
      ),
    },
    {
      label: "Users",
      path: "/admin/users",
      icon: <HiOutlineUsers aria-hidden="true" />,
    },
    {
      label: "Departments",
      path: "/admin/departments",
      icon: (
        <HiOutlineBuildingOffice2 aria-hidden="true" />
      ),
    },
    {
      label: "Reports",
      path: "/admin/reports",
      icon: <HiOutlineChartBar aria-hidden="true" />,
    },
    {
      label: "Notifications",
      path: "/admin/notifications",
      icon: <HiOutlineBell aria-hidden="true" />,
    },
  ],
};