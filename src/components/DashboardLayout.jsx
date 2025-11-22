// DashboardLayout.js
import React from 'react';
import styled from 'styled-components';
import { FiMenu, FiX, FiHome, FiBarChart2, FiLogOut } from 'react-icons/fi';
import { useLayout } from './LayoutContext';
import Navbar from './Navbar';

// --- Styled Components ---


const LayoutWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background.secondary};
  color: ${props => props.theme.textColor};
`;

const SidebarContainer = styled.aside`
  width: ${({ isOpen }) => (isOpen ? '260px' : '80px')};
  background-color: ${props => props.theme.colors.background.primary};
  color: ${props => props.theme.colors.text.primary};
  transition: width 0.3s ease-in-out;
  position: fixed;
  height: 100%;
  padding: 1rem 0;
  box-shadow: 2px 0 10px ${props => props.theme.shadows.md};
  margin-top: 60px;

  @media (max-width: 768px) {
    position: absolute;
    height: 100vh;
    z-index: 1000;
    width: ${({ isOpen }) => (isOpen ? '260px' : '0')};
    overflow-x: hidden;
  }
`;

const SidebarHeader = styled.div`
  display: flex;
  justify-content: ${({ isOpen }) => (isOpen ? 'space-between' : 'center')};
  align-items: center;
  padding: 0 1rem 2rem;
  height: 60px;
  white-space: nowrap;
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transition: opacity 0.3s;
  color: ${props => props.theme.colors.primary[500]};

`;

const CollapseButton = styled.button`
  background: ${props => props.theme.colors.primary[500]};
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${props => props.theme.borderRadius.md};
  margin-left: ${({ isOpen }) => (isOpen ? '0' : 'auto')};

`;

const NavItem = styled.div`
  display: ${(props) => (props.isOpen ? 'flex' : 'block')};
  align-items: center;
  justify-content: center;
  padding: ${(props) => (props.isOpen ? '12px 20px' : '12px 0')};
  margin: 0.5rem 0;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
  color: ${props => props.theme.colors.primary[500]};

  &:hover {
    background-color: ${props => props.theme.colors.background.hover};
    color: ${props => props.theme.colors.primary.main};
  }

  /* جب سائیڈ بار بند ہو تو صرف آئیکن نظر آئے */
  justify-content: ${({ isOpen }) => (isOpen ? 'flex-start' : 'center')};
`;

const NavIcon = styled.span`
  min-width: 2rem;
  display: flex;
  justify-content: center;
`;

const NavText = styled.span`
  margin-left: 1rem;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transition: opacity 0.2s;

  @media (max-width: 768px) {
    display: ${({ isOpen }) => (isOpen ? 'inline' : 'none')};
  }
`;

const MainContentArea = styled.main`
  flex-grow: 1;
  /* Main area sidebar ki width ke mutabiq adjust ho */
  margin-left: ${({ isOpen }) => (isOpen ? '260px' : '80px')};
  transition: margin-left 0.3s ease-in-out;
  margin-top: 60px;
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;



const MainArea = styled.div`
  padding: 1.5rem;
  /* Charts ki spacing yahan control hogi */
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;


// --- Component ---

const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar } = useLayout();
  
  const NavLink = ({ icon: Icon, text }) => (
    <NavItem isOpen={isSidebarOpen}>
      <NavIcon><Icon size={20} /></NavIcon>
      <NavText isOpen={isSidebarOpen}>{text}</NavText>
    </NavItem>
  );

  return (
    <SidebarContainer isOpen={isSidebarOpen}>
      <SidebarHeader isOpen={isSidebarOpen}>
        {/* <Logo isOpen={isSidebarOpen}>UI Kit</Logo> */}
        <CollapseButton onClick={toggleSidebar}>
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </CollapseButton>
      </SidebarHeader>

      <NavLink icon={FiHome} text="Dashboard" />
      <NavLink icon={FiBarChart2} text="Charts" />
      <NavLink icon={FiLogOut} text="Logout" />
    </SidebarContainer>
  );
};



const DashboardLayout = ({ children }) => {
  const { isSidebarOpen } = useLayout();

  return (
    <LayoutWrapper>
        {/* Sidebar ko MainContent ke bahar rakhen */}
        <Navbar />
        <Sidebar />
        
        <MainContentArea isOpen={isSidebarOpen}>
            
            <MainArea>
                {/* Jahan aap charts render karenge */}
                {children}
            </MainArea>
        </MainContentArea>
    </LayoutWrapper>
  );
};

export default DashboardLayout;