import styled, { css } from "styled-components";

type UserRole = "student" | "staff" | "admin";

interface DemoRoleCardProps {
  $role: UserRole;
}

const accessibleFocus = css`
  &:focus-visible {
    outline: 3px solid
      ${({ theme }) => theme.colors.focus.ringTransparent};
    outline-offset: 3px;
  }
`;

const reducedMotion = css`
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const LandingContainer = styled.main`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.neutral.background};

  @media ${({ theme }) => theme.media.tablet} {
    display: grid;
    grid-template-columns: 42% 58%;
  }

  @media ${({ theme }) => theme.media.laptop} {
    grid-template-columns: minmax(27rem, 46%) 1fr;
  }

  @media ${({ theme }) => theme.media.desktop} {
    grid-template-columns: minmax(32rem, 44%) 1fr;
  }
`;

export const LeftPanel = styled.section`
  display: none;

  @media ${({ theme }) => theme.media.tablet} {
    display: flex;
    min-height: 100vh;
    flex-direction: column;
    padding: ${({ theme }) => theme.spacing.xl};
    overflow: hidden;
    color: ${({ theme }) => theme.colors.neutral.white};
    background-color: ${({ theme }) => theme.colors.primary.navy};
    background-image:
      linear-gradient(
        rgba(255, 255, 255, 0.045) 1px,
        transparent 1px
      ),
      linear-gradient(
        90deg,
        rgba(255, 255, 255, 0.045) 1px,
        transparent 1px
      );
    background-size: 2.75rem 2.75rem;
  }

  @media ${({ theme }) => theme.media.laptop} {
    padding: ${({ theme }) => theme.spacing["2xl"]};
  }

  @media ${({ theme }) => theme.media.desktop} {
    padding: ${({ theme }) => theme.spacing["3xl"]};
  }
`;

export const Brand = styled.header`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const BrandIcon = styled.div`
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  flex-shrink: 0;
  place-items: center;
  color: ${({ theme }) => theme.colors.primary.navy};
  background: ${({ theme }) => theme.colors.primary.gold};
  border-radius: ${({ theme }) => theme.radius.medium};
`;

export const BrandName = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  line-height: ${({ theme }) => theme.typography.lineHeight.tight};
`;

export const CollegeName = styled.p`
  margin: ${({ theme }) => theme.spacing.xs} 0 0;
  color: ${({ theme }) => theme.colors.primary.blueLight};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

export const HeroContent = styled.div`
  max-width: 29rem;
  margin-top: ${({ theme }) => theme.spacing["4xl"]};

  h1 {
    margin: 0;
    font-size: ${({ theme }) => theme.typography.fontSize["4xl"]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    line-height: ${({ theme }) => theme.typography.lineHeight.tight};
    letter-spacing: -0.075rem;
  }

  p {
    max-width: 25rem;
    margin: ${({ theme }) => theme.spacing.xl} 0 0;
    color: #d7e6fa;
    font-size: ${({ theme }) => theme.typography.fontSize.base};
    line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
  }

  @media ${({ theme }) => theme.media.laptop} {
    margin-top: ${({ theme }) => theme.spacing["5xl"]};

    h1 {
      font-size: ${({ theme }) => theme.typography.fontSize["5xl"]};
    }
  }
`;

export const InformationFooter = styled.div`
  margin-top: auto;
`;

export const DepartmentsSection = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing["2xl"]};
`;

export const SectionLabel = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.primary.blue};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extraBold};
  letter-spacing: 0.08rem;
  text-transform: uppercase;
`;

export const DepartmentList = styled.ul`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  padding: 0;
  margin: ${({ theme }) => theme.spacing.xl} 0 0;
  list-style: none;

  li {
    position: relative;
    padding-left: ${({ theme }) => theme.spacing.xl};
    font-size: ${({ theme }) => theme.typography.fontSize.sm};
  }

  li::before {
    position: absolute;
    top: 50%;
    left: 0;
    width: 0.375rem;
    height: 0.375rem;
    content: "";
    background: ${({ theme }) => theme.colors.primary.gold};
    border-radius: ${({ theme }) => theme.radius.pill};
    transform: translateY(-50%);
  }
`;

export const IntegrationSection = styled.section`
  padding-top: ${({ theme }) => theme.spacing.xl};
  border-top: 1px solid rgba(255, 255, 255, 0.14);

  p {
    margin: 0 0 ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.primary.blueLight};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
  }
`;

export const IntegrationList = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  color: #c2d2e8;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
`;

export const RightPanel = styled.section`
  display: grid;
  min-height: 100vh;
  place-items: center;
  padding: ${({ theme }) =>
    `${theme.spacing["3xl"]} ${theme.spacing.xl}`};
  background: ${({ theme }) => theme.colors.neutral.surface};

  @media ${({ theme }) => theme.media.mobile} {
    padding: ${({ theme }) =>
      `${theme.spacing["4xl"]} ${theme.spacing["2xl"]}`};
  }

  @media ${({ theme }) => theme.media.tablet} {
    padding: ${({ theme }) => theme.spacing["2xl"]};
  }

  @media ${({ theme }) => theme.media.laptop} {
    padding: ${({ theme }) => theme.spacing["4xl"]};
  }
`;

export const LoginContainer = styled.div`
  width: min(100%, 25rem);
  text-align: center;

  h2 {
    margin: 0;
    color: ${({ theme }) => theme.colors.neutral.textPrimary};
    font-size: ${({ theme }) => theme.typography.fontSize["2xl"]};
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    letter-spacing: -0.03rem;
  }
`;

export const LoginLogo = styled.div`
  display: grid;
  width: 3.25rem;
  height: 3.25rem;
  margin: 0 auto ${({ theme }) => theme.spacing.xl};
  place-items: center;
  color: ${({ theme }) => theme.colors.primary.gold};
  background: ${({ theme }) => theme.colors.primary.navy};
  border-radius: ${({ theme }) => theme.radius.large};
  box-shadow: ${({ theme }) => theme.shadows.large};
`;

export const LoginDescription = styled.p`
  margin: ${({ theme }) => theme.spacing.sm} 0
    ${({ theme }) => theme.spacing["2xl"]};
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  line-height: ${({ theme }) => theme.typography.lineHeight.normal};
`;

export const MicrosoftButton = styled.button`
  display: flex;
  width: 100%;
  min-height: 3rem;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) =>
    `${theme.spacing.md} ${theme.spacing.lg}`};
  color: ${({ theme }) => theme.colors.neutral.textPrimary};
  background: ${({ theme }) => theme.colors.neutral.white};
  border: 1px solid ${({ theme }) => theme.colors.neutral.border};
  border-radius: ${({ theme }) => theme.radius.medium};
  box-shadow: ${({ theme }) => theme.shadows.small};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.transition.fast},
    box-shadow ${({ theme }) => theme.transition.fast},
    transform ${({ theme }) => theme.transition.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary.blue};
    box-shadow: ${({ theme }) => theme.shadows.medium};
    transform: translateY(-1px);
  }

  ${accessibleFocus}
  ${reducedMotion}
`;

export const MicrosoftLogo = styled.span`
  display: grid;
  grid-template-columns: repeat(2, 0.5rem);
  grid-template-rows: repeat(2, 0.5rem);
  flex-shrink: 0;
  gap: 0.1rem;

  span:nth-child(1) {
    background: #f25022;
  }

  span:nth-child(2) {
    background: #7fba00;
  }

  span:nth-child(3) {
    background: #00a4ef;
  }

  span:nth-child(4) {
    background: #ffb900;
  }
`;

export const Divider = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.lg};
  margin: ${({ theme }) => theme.spacing["2xl"]} 0
    ${({ theme }) => theme.spacing.xl};

  span {
    height: 1px;
    background: ${({ theme }) => theme.colors.neutral.borderLight};
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.neutral.textLight};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
    font-weight: ${({ theme }) => theme.typography.fontWeight.extraBold};
    letter-spacing: 0.05rem;
    text-transform: uppercase;
  }
`;

export const DemoInstruction = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
`;

export const DemoRoleGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing.md};

  @media ${({ theme }) => theme.media.mobile} {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const DemoRoleCard = styled.button<DemoRoleCardProps>`
  display: flex;
  min-height: 6rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.neutral.textPrimary};
  background: ${({ theme }) => theme.colors.neutral.white};
  border: 1px solid ${({ theme }) => theme.colors.neutral.borderLight};
  border-radius: ${({ theme }) => theme.radius.medium};
  cursor: pointer;
  transition:
    border-color ${({ theme }) => theme.transition.fast},
    box-shadow ${({ theme }) => theme.transition.fast},
    transform ${({ theme }) => theme.transition.fast};

  &:hover {
    border-color: ${({ theme, $role }) => theme.colors.role[$role]};
    box-shadow: ${({ theme }) => theme.shadows.medium};
    transform: translateY(-2px);
  }

  &:hover svg {
    color: ${({ theme, $role }) => theme.colors.role[$role]};
  }

  ${accessibleFocus}
  ${reducedMotion}
`;

export const DemoRoleIcon = styled.span`
  display: grid;
  width: 2rem;
  height: 2rem;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  place-items: center;

  svg {
    color: ${({ theme }) => theme.colors.neutral.textLight};
    transition: color ${({ theme }) => theme.transition.fast};
  }
`;

export const DemoRoleTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.extraBold};
`;

export const DemoRoleName = styled.span`
  margin-top: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`;

export const LoginFooter = styled.footer`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing["2xl"]};
  color: ${({ theme }) => theme.colors.neutral.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};

  a {
    color: ${({ theme }) => theme.colors.primary.navyLight};
    text-decoration: none;
    border-radius: ${({ theme }) => theme.radius.small};
  }

  a::before {
    margin-right: ${({ theme }) => theme.spacing.sm};
    content: "•";
    color: ${({ theme }) => theme.colors.neutral.textLight};
  }

  a:hover {
    text-decoration: underline;
  }

  a:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focus.ring};
    outline-offset: 3px;
  }
`;