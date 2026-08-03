import styled from "styled-components";

export const PageHeaderContainer = styled.header`
  width: 100%;
  margin-bottom: 26px;

  @media (min-width: 768px) {
    margin-bottom: 32px;
  }
`;

export const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
`;

export const HeaderText = styled.div`
  max-width: 720px;
`;

export const HeaderEyebrow = styled.p`
  margin: 0 0 7px;
  color: #1769aa;

  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
`;

export const HeaderTitle = styled.h1`
  margin: 0;
  color: #172033;

  font-size: clamp(26px, 4vw, 36px);
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -0.025em;
`;

export const HeaderDescription = styled.p`
  max-width: 680px;
  margin: 9px 0 0;
  color: #66758a;

  font-size: 14px;
  line-height: 1.65;

  @media (min-width: 768px) {
    font-size: 15px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;

  @media (min-width: 768px) {
    flex-shrink: 0;
    justify-content: flex-end;
  }
`;