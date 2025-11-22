import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { FiBell, FiUser, FiChevronDown, FiLogOut } from "react-icons/fi";
import { FaTachometerAlt } from "react-icons/fa";
import ThemeSwitcher from "../ui/themeProvider/toggleTheme";

const Navbar = ({ width = "100%" }) => {



  return (
    <NavbarWrapper width={width}>
      <LogoOuter>
        <LogoIcon>
          <FaTachometerAlt />
        </LogoIcon>
        <Logo>Sylo DataViz</Logo>
      </LogoOuter>

      <RightControls>
        <ThemeSwitcher />

       
      </RightControls>
    </NavbarWrapper>
  );
};

export default Navbar;

/* ---------------------- Styled Components ---------------------- */

const NavbarWrapper = styled.header`
  height: 60px;
  background: ${({ theme }) => theme.colors.background.primary};
  box-shadow: ${(props) => props.theme.shadows.md};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  position: fixed;
  top: 0;
  z-index: 100;
  width: ${(props) => props.width};
`;

const LogoOuter = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.primary[500]};
  text-transform: capitalize;
  transition: 0.5s;
`;

const LogoIcon = styled.div`
  font-size: 2rem;
  color: ${(props) => props.theme.colors.primary[500]};
  transition: 0.5s;
`;

const RightControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: relative;
  padding-right: 2rem;
`;


