export type CaseStatus =
  | "NEW"
  | "ASSIGNED"
  | "IN_PROGRESS"
  | "WAITING_FOR_STUDENT"
  | "RESOLVED"
  | "CLOSED";

export type CasePriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface StudentCase {
  id: string;
  caseNumber: string;
  title: string;
  department: string;
  status: CaseStatus;
  priority: CasePriority;
  updatedAt: string;
  assignedStaff?: string;
}

export interface ActivityItem {
  id: string;
  message: string;
  time: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "status" | "comment" | "assigned" | "resolved";
}

export interface QuickLink {
  id: string;
  label: string;
  href: string;
}

export const studentCases: StudentCase[] = [
  {
    id: "1",
    caseNumber: "CASE-2024-001",
    title: "Financial Aid Appeal for Spring 2025",
    department: "Financial Aid",
    status: "IN_PROGRESS",
    priority: "HIGH",
    updatedAt: "Nov 18, 2024",
    assignedStaff: "Dr. Patricia Nguyen",
  },
];

export const recentActivity: ActivityItem[] = [
  {
    id: "1",
    message: "Status updated to In Progress on CASE-2024-001",
    time: "2 hours ago",
  },
  {
    id: "2",
    message: "Staff comment added to CASE-2024-002 by Sarah Mitchell",
    time: "5 hours ago",
  },
  {
    id: "3",
    message: "CASE-2024-005 marked as Resolved",
    time: "1 day ago",
  },
  {
    id: "4",
    message: "CASE-2024-001 submitted and routed to Financial Aid",
    time: "Nov 12",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "1",
    title: "Case Status Updated",
    message:
      "Your case CASE-2024-001 has been moved to In Progress by Dr. Patricia Nguyen.",
    time: "2 hours ago",
    type: "status",
  },
  {
    id: "2",
    title: "New Comment on Your Case",
    message:
      'Sarah Mitchell replied to CASE-2024-002: "We are reviewing your schedule conflict and will update you shortly."',
    time: "5 hours ago",
    type: "comment",
  },
  {
    id: "3",
    title: "Case Assigned",
    message:
      "CASE-2024-006 has been assigned to Marcus Reid from IT Help Desk.",
    time: "6 hours ago",
    type: "assigned",
  },
  {
    id: "4",
    title: "Case Resolved",
    message:
      "CASE-2024-005 has been marked as Resolved. Please review and close if satisfied.",
    time: "1 day ago",
    type: "resolved",
  },
];

export const quickLinks: QuickLink[] = [
  {
    id: "1",
    label: "Financial Aid Office",
    href: "#",
  },
  {
    id: "2",
    label: "Academic Calendar",
    href: "#",
  },
  {
    id: "3",
    label: "Student Portal",
    href: "#",
  },
  {
    id: "4",
    label: "Library Resources",
    href: "#",
  },
  {
    id: "5",
    label: "IT Support Chat",
    href: "#",
  },
];