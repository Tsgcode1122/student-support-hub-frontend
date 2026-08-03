import type { ReactNode } from "react";

import {
  HeaderActions,
  HeaderContent,
  HeaderDescription,
  HeaderEyebrow,
  HeaderText,
  HeaderTitle,
  PageHeaderContainer,
} from "./PageHeader.styles";

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  eyebrow,
  actions,
}: PageHeaderProps) {
  return (
    <PageHeaderContainer>
      <HeaderContent>
        <HeaderText>
          {eyebrow && (
            <HeaderEyebrow>{eyebrow}</HeaderEyebrow>
          )}

          <HeaderTitle>{title}</HeaderTitle>

          {description && (
            <HeaderDescription>
              {description}
            </HeaderDescription>
          )}
        </HeaderText>

        {actions && (
          <HeaderActions>{actions}</HeaderActions>
        )}
      </HeaderContent>
    </PageHeaderContainer>
  );
}