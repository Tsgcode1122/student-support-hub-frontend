// src/pages/LandingPage/LandingPage.tsx

import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { HiOutlineUsers } from "react-icons/hi2";
import { MdOutlineSupportAgent } from "react-icons/md";
import { PiStudentBold } from "react-icons/pi";
import { RiAdminLine } from "react-icons/ri";

import {
  Brand,
  BrandIcon,
  BrandName,
  CollegeName,
  DemoInstruction,
  DemoRoleCard,
  DemoRoleGrid,
  DemoRoleIcon,
  DemoRoleName,
  DemoRoleTitle,
  DepartmentList,
  DepartmentsSection,
  Divider,
  HeroContent,
  InformationFooter,
  IntegrationList,
  IntegrationSection,
  LandingContainer,
  LeftPanel,
  LoginContainer,
  LoginDescription,
  LoginFooter,
  LoginLogo,
  MicrosoftButton,
  RightPanel,
  SectionLabel,
  MicrosoftLogo,
} from "./LandingPage.styles";

type UserRole = "student" | "staff" | "admin";

interface DemoRole {
  role: UserRole;
  title: string;
  name: string;
  destination: string;
  icon: ReactNode;
}

const supportedDepartments: string[] = [
  "Financial Aid",
  "Academic Advising",
  "IT Help Desk",
  "Registrar",
  "Admissions",
];

const demoRoles: DemoRole[] = [
  {
    role: "student",
    title: "Student",
    name: "Maria Santos",
    destination: "/student/dashboard",
    icon: <PiStudentBold size={28} aria-hidden="true" />,
  },
  {
    role: "staff",
    title: "Faculty / Staff",
    name: "Dr. P. Nguyen",
    destination: "/staff/dashboard",
    icon: <HiOutlineUsers size={28} aria-hidden="true" />,
  },
  {
    role: "admin",
    title: "Administrator",
    name: "Jennifer Park",
    destination: "/admin/dashboard",
    icon: <RiAdminLine size={28} aria-hidden="true" />,
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const handleMicrosoftLogin = (): void => {
    window.location.href = "/api/auth/microsoft";
  };

  const handleDemoLogin = (selectedRole: DemoRole): void => {
    localStorage.setItem("demoRole", selectedRole.role);
    localStorage.setItem("demoUserName", selectedRole.name);

    navigate(selectedRole.destination);
  };

  return (
    <LandingContainer>
      <LeftPanel aria-labelledby="landing-heading">
        <Brand>
          <BrandIcon aria-hidden="true">
            <MdOutlineSupportAgent size={22} />
          </BrandIcon>

          <div>
            <BrandName>Student Support Hub</BrandName>
            <CollegeName>Ridgeline Community College</CollegeName>
          </div>
        </Brand>

        <HeroContent>
          <h1 id="landing-heading">
            Your academic support,
            <br />
            centralised.
          </h1>

          <p>
            Submit requests, track progress, and connect with the right
            department—all in one place.
          </p>
        </HeroContent>

        <InformationFooter>
          <DepartmentsSection aria-labelledby="departments-heading">
            <SectionLabel id="departments-heading">
              Departments supported
            </SectionLabel>

            <DepartmentList>
              {supportedDepartments.map((department) => (
                <li key={department}>{department}</li>
              ))}
            </DepartmentList>
          </DepartmentsSection>

          <IntegrationSection>
            <p>Integrated with</p>

            <IntegrationList>
              <span>Salesforce CRM</span>
              <span aria-hidden="true">•</span>
              <span>Microsoft</span>
            </IntegrationList>
          </IntegrationSection>
        </InformationFooter>
      </LeftPanel>

      <RightPanel aria-labelledby="login-heading">
        <LoginContainer>
          <LoginLogo aria-hidden="true">
            <MdOutlineSupportAgent size={30} />
          </LoginLogo>

          <h2 id="login-heading">Welcome to Student Support Hub</h2>

          <LoginDescription>
            Sign in using your college Microsoft account.
          </LoginDescription>

          <MicrosoftButton type="button" onClick={handleMicrosoftLogin}>
            <MicrosoftLogo aria-hidden="true">
  <span />
  <span />
  <span />
  <span />
</MicrosoftLogo>

<span>Sign in with Microsoft</span>
          </MicrosoftButton>

          <Divider aria-hidden="true">
            <span />
            <p>Demo access</p>
            <span />
          </Divider>

          <DemoInstruction>
            Choose a role to explore the prototype.
          </DemoInstruction>

          <DemoRoleGrid>
            {demoRoles.map((demoRole) => (
              <DemoRoleCard
                key={demoRole.role}
                type="button"
                $role={demoRole.role}
                onClick={() => handleDemoLogin(demoRole)}
                aria-label={`Explore the prototype as ${demoRole.title}, demo user ${demoRole.name}`}
              >
                <DemoRoleIcon>{demoRole.icon}</DemoRoleIcon>

                <DemoRoleTitle>{demoRole.title}</DemoRoleTitle>

                <DemoRoleName>{demoRole.name}</DemoRoleName>
              </DemoRoleCard>
            ))}
          </DemoRoleGrid>

          <LoginFooter>
            <span>Ridgeline Community College © 2026</span>

            <a href="/privacy">Privacy Policy</a>

            <a href="/accessibility">Accessibility</a>
          </LoginFooter>
        </LoginContainer>
      </RightPanel>
    </LandingContainer>
  );
}