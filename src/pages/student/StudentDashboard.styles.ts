import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

import type {
  CasePriority,
  CaseStatus,
} from "./studentDashboard.data";

type StatAccent = "navy" | "gold" | "green";

interface StatCardProps {
  $accent: StatAccent;
}

interface StatusBadgeProps {
  $status: CaseStatus;
}

interface PriorityBadgeProps {
  $priority: CasePriority;
}

const focusVisible = css`
  &:focus-visible {
    outline: 3px solid
      ${({ theme }) => theme.colors.focus.ringTransparent};
    outline-offset: 3px;
  }
`;

const statAccentColors: Record<StatAccent, string> = {
  navy: "#0b2b57",
  gold: "#ffb81c",
  green: "#2bb673",
};

export const HeroBanner = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  justify-content: space-between;

  padding: ${({ theme }) =>
    `${theme.spacing.xl} ${theme.spacing["2xl"]}`};

  border-radius: ${({ theme }) => theme.radius.large};
  background: linear-gradient(135deg, #08264f, #113a76);
  color: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.medium};

  @media ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
    align-items: center;
  }
`;

export const HeroContent = styled.div`
  p {
    margin: ${({ theme }) => theme.spacing.sm} 0 0;
    color: #dce9f8;
    font-size: ${({ theme }) => theme.typography.fontSize.sm};
  }
`;

export const HeroEyebrow = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

export const HeroTitle = styled.h1`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  font-size: ${({ theme }) => theme.typography.fontSize["2xl"]};
  line-height: ${({ theme }) => theme.typography.lineHeight.tight};
`;

export const NewRequestButton = styled.button`
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  padding: ${({ theme }) =>
    `${theme.spacing.md} ${theme.spacing.xl}`};

  border: 0;
  border-radius: ${({ theme }) => theme.radius.medium};
  background: ${({ theme }) => theme.colors.primary.gold};
  color: ${({ theme }) => theme.colors.primary.navy};

  font: inherit;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;

  svg {
    width: 18px;
    height: 18px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.primary.goldDark};
  }

  ${focusVisible}
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  margin-top: ${({ theme }) => theme.spacing.xl};

  @media ${({ theme }) => theme.media.tablet} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const StatCard = styled.article<StatCardProps>`
  position: relative;

  min-height: 96px;
  padding: ${({ theme }) => theme.spacing.xl};

  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-left: 3px solid
    ${({ $accent }) => statAccentColors[$accent]};
  border-radius: ${({ theme }) => theme.radius.large};
  background: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

export const StatLabel = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.neutral.textLight};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extraBold};
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

export const StatValue = styled.p`
  margin: ${({ theme }) => theme.spacing.sm} 0 0;
  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: ${({ theme }) => theme.typography.fontSize["2xl"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
`;

export const StatDescription = styled.p`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

export const DashboardGrid = styled.section`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.xl};

  margin-top: ${({ theme }) => theme.spacing.xl};

  @media ${({ theme }) => theme.media.laptop} {
    grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr);
  }
`;

export const MainColumn = styled.div`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const RightColumn = styled.aside`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const DashboardSection = styled.section`
  min-width: 0;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};

  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const SectionTitle = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extraBold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;

export const ViewAllLink = styled(Link)`
  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }

  ${focusVisible}
`;

export const CaseCard = styled.article`
  min-width: 0;
  padding: ${({ theme }) => theme.spacing.lg};

  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-radius: ${({ theme }) => theme.radius.large};
  background: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.small};

  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.transition.fast},
    box-shadow ${({ theme }) => theme.transition.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary.blue};
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }

  ${focusVisible}
`;

export const CaseContent = styled.div`
  min-width: 0;
`;

export const CaseHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};

  @media ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
    justify-content: space-between;
  }
`;

export const CaseMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  color: ${({ theme }) => theme.colors.neutral.textLight};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

export const CaseNumber = styled.span`
  padding: ${({ theme }) =>
    `${theme.spacing.xs} ${theme.spacing.sm}`};

  border-radius: ${({ theme }) => theme.radius.small};
  background: ${({ theme }) => theme.colors.neutral.background};
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-family: monospace;
`;

export const CaseMetaRight = styled.div`
  display: grid;
  gap: 2px;
  color: ${({ theme }) => theme.colors.neutral.textLight};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};

  @media ${({ theme }) => theme.media.tablet} {
    justify-items: end;
    text-align: right;
  }

  strong {
    color: ${({ theme }) => theme.colors.neutral.textSecondary};
  }
`;

export const CaseDetails = styled.div`
  margin-top: ${({ theme }) => theme.spacing.sm};
`;

export const CaseTitle = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

export const CaseBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};

  margin-top: ${({ theme }) => theme.spacing.sm};
`;

const statusStyles: Record<
  CaseStatus,
  ReturnType<typeof css>
> = {
  NEW: css`
    background: #eef2f7;
    color: #475569;
  `,
  ASSIGNED: css`
    background: #e8f0ff;
    color: #1d4ed8;
  `,
  IN_PROGRESS: css`
    background: #fff5d6;
    color: #b45309;
  `,
  WAITING_FOR_STUDENT: css`
    background: #f3e8ff;
    color: #7e22ce;
  `,
  RESOLVED: css`
    background: #dcfce7;
    color: #166534;
  `,
  CLOSED: css`
    background: #e5e7eb;
    color: #374151;
  `,
};

export const StatusBadge = styled.span<StatusBadgeProps>`
  display: inline-flex;
  align-items: center;

  min-height: 24px;
  padding: 3px 9px;

  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  ${({ $status }) => statusStyles[$status]}
`;

const priorityStyles: Record<
  CasePriority,
  ReturnType<typeof css>
> = {
  LOW: css`
    background: #eef2f7;
    color: #475569;
  `,
  MEDIUM: css`
    background: #e8f0ff;
    color: #1d4ed8;
  `,
  HIGH: css`
    background: #fff0e5;
    color: #c2410c;
  `,
  URGENT: css`
    background: #fee2e2;
    color: #b91c1c;
  `,
};

export const PriorityBadge = styled.span<PriorityBadgeProps>`
  display: inline-flex;
  align-items: center;

  min-height: 24px;
  padding: 3px 9px;

  border-radius: ${({ theme }) => theme.radius.small};
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};

  ${({ $priority }) => priorityStyles[$priority]}
`;

export const ActivityCard = styled.section`
  padding: ${({ theme }) => theme.spacing.lg};

  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-radius: ${({ theme }) => theme.radius.large};
  background: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

export const ActivityList = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};

  margin-top: ${({ theme }) => theme.spacing.lg};
`;

export const ActivityItemRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const ActivityIcon = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 24px;
  height: 24px;

  border-radius: 50%;
  background: ${({ theme }) => theme.colors.neutral.background};
  color: ${({ theme }) => theme.colors.neutral.textLight};

  svg {
    width: 13px;
    height: 13px;
  }
`;

export const ActivityText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.neutral.textSecondary};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

export const ActivityMeta = styled.p`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  color: ${({ theme }) => theme.colors.neutral.textLight};
  font-size: 11px;
`;

export const NotificationList = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const NotificationCard = styled.article`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};

  padding: ${({ theme }) => theme.spacing.md};

  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-left: 2px solid ${({ theme }) => theme.colors.primary.gold};
  border-radius: ${({ theme }) => theme.radius.large};
  background: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

export const NotificationIcon = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 28px;
  height: 28px;

  border-radius: 50%;
  background: #fff7dd;
  color: ${({ theme }) => theme.colors.primary.navy};

  svg {
    width: 15px;
    height: 15px;
  }
`;

export const NotificationContent = styled.div`
  min-width: 0;
`;

export const NotificationHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const NotificationTitle = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: 11px;
`;

export const NotificationMessage = styled.p`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: 11px;
  line-height: 1.45;
`;

export const NotificationTime = styled.p`
  margin: ${({ theme }) => theme.spacing.sm} 0 0;
  color: ${({ theme }) => theme.colors.neutral.textLight};
  font-size: 10px;
`;

export const QuickLinksCard = styled.section`
  padding: ${({ theme }) => theme.spacing.lg};

  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-radius: ${({ theme }) => theme.radius.large};
  background: ${({ theme }) => theme.colors.neutral.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

export const QuickLinksList = styled.div`
  display: grid;
  margin-top: ${({ theme }) => theme.spacing.md};
`;

export const QuickLinkItem = styled.a`
  display: flex;
  min-height: 38px;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};

  color: ${({ theme }) => theme.colors.primary.navy};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  text-decoration: none;

  svg {
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    color: ${({ theme }) => theme.colors.neutral.textLight};
  }

  &:hover {
    text-decoration: underline;
  }

  ${focusVisible}
`;