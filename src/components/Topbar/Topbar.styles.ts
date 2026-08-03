import styled from "styled-components";
import { Link } from "react-router-dom";

export const TopbarContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: 60;

  /* width: 100%; */
  min-height: var(--topbar-height);

  border-bottom: 1px solid #e4e9f0;
  background: rgb(255 255 255 / 96%);
  backdrop-filter: blur(10px);
`;

export const TopbarContent = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  width: 100%;
  min-height: var(--topbar-height);
  padding: 0 16px;

  @media (min-width: 768px) {
    gap: 20px;
    padding: 0 28px;
  }

  @media (min-width: 1024px) {
    padding: 0 40px;
  }

  @media (min-width: 1440px) {
    padding-right: 56px;
    padding-left: 56px;
  }
`;

export const MenuButton = styled.button`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 42px;
  height: 42px;

  padding: 0;
  border: 1px solid #dde4ec;
  border-radius: 9px;
  background: #ffffff;
  color: #26364a;
  cursor: pointer;

  svg {
    width: 24px;
    height: 24px;
  }

  &:hover {
    border-color: #b8c7d8;
    background: #f6f8fb;
  }

  &:focus-visible {
    outline: 3px solid rgb(34 126 213 / 28%);
    outline-offset: 2px;
  }

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const SearchContainer = styled.form`
  position: relative;

  display: none;
  flex: 1;
  align-items: center;

  max-width: 520px;

  svg {
    position: absolute;
    left: 14px;

    width: 20px;
    height: 20px;
    color: #718096;
    pointer-events: none;
  }

  @media (min-width: 768px) {
    display: flex;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 43px;
  padding: 0 16px 0 43px;

  border: 1px solid #dde4ec;
  border-radius: 10px;
  background: #f8fafc;
  color: #172033;

  font: inherit;
  font-size: 14px;

  &::placeholder {
    color: #8290a3;
  }

  &:hover {
    border-color: #c3cfdd;
  }

  &:focus {
    border-color: #227ed5;
    outline: 3px solid rgb(34 126 213 / 15%);
    background: #ffffff;
  }
`;

export const TopbarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  margin-left: auto;

  @media (min-width: 768px) {
    gap: 12px;
  }
`;

export const IconButton = styled.button`
  position: relative;

  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 42px;
  height: 42px;

  padding: 0;
  border: 1px solid transparent;
  border-radius: 50%;
  background: transparent;
  color: #34465b;
  cursor: pointer;

  svg {
    width: 23px;
    height: 23px;
  }

  &:hover {
    border-color: #e0e6ed;
    background: #f4f7fa;
  }

  &:focus-visible {
    outline: 3px solid rgb(34 126 213 / 28%);
    outline-offset: 2px;
  }
`;

export const NotificationBadge = styled.span`
  position: absolute;
  top: 1px;
  right: 0;

  display: grid;
  place-items: center;

  min-width: 17px;
  height: 17px;
  padding: 0 4px;

  border: 2px solid #ffffff;
  border-radius: 999px;
  background: #d92d20;
  color: #ffffff;

  font-size: 9px;
  font-weight: 700;
  line-height: 1;
`;

export const ProfileButton = styled.button`
  display: flex;
  align-items: center;
  gap: 9px;

  min-height: 48px;
  padding: 4px;

  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: #26364a;
  cursor: pointer;

  > svg {
    display: none;
    width: 17px;
    height: 17px;
    color: #718096;
  }

  &:hover {
    border-color: #e0e6ed;
    background: #f7f9fb;
  }

  &:focus-visible {
    outline: 3px solid rgb(34 126 213 / 28%);
    outline-offset: 2px;
  }

  @media (min-width: 768px) {
    padding: 4px 8px 4px 4px;

    > svg {
      display: block;
    }
  }
`;

export const Avatar = styled.span`
  display: grid;
  flex-shrink: 0;
  place-items: center;

  width: 38px;
  height: 38px;

  border-radius: 50%;
  background: #174f86;
  color: #ffffff;
`;

export const AvatarText = styled.span`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.03em;
`;

export const ProfileDetails = styled.span`
  display: none;
  min-width: 0;
  text-align: left;

  strong,
  span {
    display: block;
    overflow: hidden;
    max-width: 170px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    color: #172033;
    font-size: 13px;
    line-height: 1.3;
  }

  span {
    margin-top: 2px;
    color: #718096;
    font-size: 11px;
  }

  @media (min-width: 768px) {
    display: block;
  }
`;

export const ProfileMenu = styled.div`
  position: absolute;
  top: calc(100% - 5px);
  right: 16px;
  z-index: 70;

  display: grid;
  gap: 3px;

  width: 210px;
  padding: 8px;

  border: 1px solid #e0e6ed;
  border-radius: 11px;
  background: #ffffff;
  box-shadow: 0 14px 40px rgb(15 23 42 / 15%);

  @media (min-width: 768px) {
    right: 28px;
  }

  @media (min-width: 1024px) {
    right: 40px;
  }

  @media (min-width: 1440px) {
    right: 56px;
  }
`;

export const ProfileMenuLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;

  min-height: 40px;
  padding: 8px 10px;

  border-radius: 7px;
  color: #34465b;

  font-size: 13px;
  font-weight: 500;
  text-decoration: none;

  svg {
    width: 19px;
    height: 19px;
  }

  &:hover {
    background: #f4f7fa;
    color: #174f86;
  }

  &:focus-visible {
    outline: 3px solid rgb(34 126 213 / 28%);
    outline-offset: 1px;
  }
`;

export const ProfileMenuButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;

  min-height: 40px;
  padding: 8px 10px;

  border: 0;
  border-top: 1px solid #edf0f4;
  border-radius: 7px;
  background: transparent;
  color: #b42318;

  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  svg {
    width: 19px;
    height: 19px;
  }

  &:hover {
    background: #fff4f2;
  }

  &:focus-visible {
    outline: 3px solid rgb(217 45 32 / 22%);
    outline-offset: 1px;
  }
`;