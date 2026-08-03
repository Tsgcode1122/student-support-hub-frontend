import { useNavigate } from "react-router-dom";

import {
  HiOutlineArrowPath,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckCircle,
  HiOutlineChevronRight,
  HiOutlinePlus,
  HiOutlineUserCircle,
} from "react-icons/hi2";

import {
  notifications,
  quickLinks,
  recentActivity,
  studentCases,
  type CasePriority,
  type CaseStatus,
  type NotificationItem,
} from "./studentDashboard.data";

import {
  ActivityCard,
  ActivityIcon,
  ActivityItemRow,
  ActivityList,
  ActivityMeta,
  ActivityText,
  CaseBadges,
  CaseCard,
  CaseContent,
  CaseDetails,
  CaseHeader,
  CaseMeta,
  CaseMetaRight,
  CaseNumber,
  CaseTitle,
  DashboardGrid,
  DashboardSection,
  HeroBanner,
  HeroContent,
  HeroEyebrow,
  HeroTitle,
  MainColumn,
  NewRequestButton,
  NotificationCard,
  NotificationContent,
  NotificationHeader,
  NotificationIcon,
  NotificationList,
  NotificationMessage,
  NotificationTitle,
  NotificationTime,
  QuickLinkItem,
  QuickLinksCard,
  QuickLinksList,
  RightColumn,
  SectionHeader,
  SectionTitle,
  StatCard,
  StatDescription,
  StatLabel,
  StatValue,
  StatsGrid,
  StatusBadge,
  PriorityBadge,
  ViewAllLink,
} from "./StudentDashboard.styles";

const statusLabels: Record<CaseStatus, string> = {
  NEW: "New",
  ASSIGNED: "Assigned",
  IN_PROGRESS: "In Progress",
  WAITING_FOR_STUDENT: "Waiting for Student",
  RESOLVED: "Resolved",
  CLOSED: "Closed",
};

const priorityLabels: Record<CasePriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

function getNotificationIcon(type: NotificationItem["type"]) {
  switch (type) {
    case "comment":
      return <HiOutlineChatBubbleLeftRight aria-hidden="true" />;

    case "assigned":
      return <HiOutlineUserCircle aria-hidden="true" />;

    case "resolved":
      return <HiOutlineCheckCircle aria-hidden="true" />;

    default:
      return <HiOutlineArrowPath aria-hidden="true" />;
  }
}

export default function StudentDashboard() {
  const navigate = useNavigate();

  const activeCases = studentCases.filter(
    (item) =>
      item.status !== "RESOLVED" && item.status !== "CLOSED",
  ).length;

  const awaitingResponse = studentCases.filter(
    (item) => item.status === "WAITING_FOR_STUDENT",
  ).length;

  const resolvedCases = studentCases.filter(
    (item) =>
      item.status === "RESOLVED" || item.status === "CLOSED",
  ).length;

  return (
    <>
      <HeroBanner>
        <HeroContent>
          <HeroEyebrow>Good morning</HeroEyebrow>

          <HeroTitle>Welcome back, Maria!</HeroTitle>

          <p>
            Spring 2025 enrollment confirmed — term begins Jan 13,
            2025.
          </p>
        </HeroContent>

        <NewRequestButton
          type="button"
          onClick={() => navigate("/student/cases/new")}
        >
          <HiOutlinePlus aria-hidden="true" />
          New Request
        </NewRequestButton>
      </HeroBanner>

      <StatsGrid>
        <StatCard $accent="navy">
          <StatLabel>Active Cases</StatLabel>
          <StatValue>{activeCases}</StatValue>
          <StatDescription>Currently open</StatDescription>
        </StatCard>

        <StatCard $accent="gold">
          <StatLabel>Awaiting Your Response</StatLabel>
          <StatValue>{awaitingResponse}</StatValue>
          <StatDescription>Action required</StatDescription>
        </StatCard>

        <StatCard $accent="green">
          <StatLabel>Resolved Cases</StatLabel>
          <StatValue>{resolvedCases}</StatValue>
          <StatDescription>Successfully closed</StatDescription>
        </StatCard>
      </StatsGrid>

      <DashboardGrid>
        <MainColumn>
          <DashboardSection>
            <SectionHeader>
              <SectionTitle>My Cases</SectionTitle>
            </SectionHeader>

            {studentCases.map((studentCase) => (
              <CaseCard
                key={studentCase.id}
                tabIndex={0}
                onClick={() =>
                  navigate(`/student/cases/${studentCase.id}`)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    navigate(`/student/cases/${studentCase.id}`);
                  }
                }}
              >
                <CaseContent>
                  <CaseHeader>
                    <CaseMeta>
                      <CaseNumber>
                        {studentCase.caseNumber}
                      </CaseNumber>

                      <span>{studentCase.department}</span>
                    </CaseMeta>

                    <CaseMetaRight>
                      <span>Updated</span>
                      <strong>{studentCase.updatedAt}</strong>
                      <span>{studentCase.assignedStaff}</span>
                    </CaseMetaRight>
                  </CaseHeader>

                  <CaseDetails>
                    <CaseTitle>{studentCase.title}</CaseTitle>

                    <CaseBadges>
                      <StatusBadge $status={studentCase.status}>
                        {statusLabels[studentCase.status]}
                      </StatusBadge>

                      <PriorityBadge $priority={studentCase.priority}>
                        {priorityLabels[studentCase.priority]}
                      </PriorityBadge>
                    </CaseBadges>
                  </CaseDetails>
                </CaseContent>
              </CaseCard>
            ))}
          </DashboardSection>

          <ActivityCard>
            <SectionTitle>Recent Activity</SectionTitle>

            <ActivityList>
              {recentActivity.map((activity) => (
                <ActivityItemRow key={activity.id}>
                  <ActivityIcon aria-hidden="true">
                    <HiOutlineArrowPath />
                  </ActivityIcon>

                  <div>
                    <ActivityText>{activity.message}</ActivityText>
                    <ActivityMeta>{activity.time}</ActivityMeta>
                  </div>
                </ActivityItemRow>
              ))}
            </ActivityList>
          </ActivityCard>
        </MainColumn>

        <RightColumn>
          <DashboardSection>
            <SectionHeader>
              <SectionTitle>Notifications</SectionTitle>

              <ViewAllLink to="/student/notifications">
                View all
              </ViewAllLink>
            </SectionHeader>

            <NotificationList>
              {notifications.map((notification) => (
                <NotificationCard key={notification.id}>
                  <NotificationIcon aria-hidden="true">
                    {getNotificationIcon(notification.type)}
                  </NotificationIcon>

                  <NotificationContent>
                    <NotificationHeader>
                      <NotificationTitle>
                        {notification.title}
                      </NotificationTitle>
                    </NotificationHeader>

                    <NotificationMessage>
                      {notification.message}
                    </NotificationMessage>

                    <NotificationTime>
                      {notification.time}
                    </NotificationTime>
                  </NotificationContent>
                </NotificationCard>
              ))}
            </NotificationList>
          </DashboardSection>

          <QuickLinksCard>
            <SectionTitle>Quick Links</SectionTitle>

            <QuickLinksList>
              {quickLinks.map((link) => (
                <QuickLinkItem
                  key={link.id}
                  href={link.href}
                >
                  <span>{link.label}</span>
                  <HiOutlineChevronRight aria-hidden="true" />
                </QuickLinkItem>
              ))}
            </QuickLinksList>
          </QuickLinksCard>
        </RightColumn>
      </DashboardGrid>
    </>
  );
}