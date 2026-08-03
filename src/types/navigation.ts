import type { ReactNode } from "react";

export type UserRole = "student" | "staff" | "admin";

export interface NavigationItem {
  label: string;
  path: string;
  icon: ReactNode;
}