import React from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  width: 100%;
`;

const NavList = styled.ul`
  display: flex;
  list-style: none;
  gap: 30px;
  padding: 0;
  margin: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 5px;
    padding: 20px;
    background-color: white;
    border-radius: 8px;
    box-shadow: ${({ theme }) => theme.effects.shadow};
  }
`;

const NavItem = styled.li`
  

  @media (max-width: 768px) {
    padding: 0;
    

    &:last-child {
      border-bottom: none;
    }
  }
`;



const NavLink = styled.a`
  text-decoration: none;
  color: ${({ theme }) => theme.colors.dark};
  font-weight: 500;
  transition: ${({ theme }) => theme.effects.transition};
  position: relative;
  padding: 5px 0;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${({ theme }) => theme.colors.primary};
    transition: ${({ theme }) => theme.effects.transition};
  }

  &:hover::after {
    width: 100%;
  }

  @media (max-width: 768px) {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    padding: 5px 0;
    
  }
`;

function MainNav({ onLinkClick }) {

  const handleClick = () => {
    if (onLinkClick) {
      onLinkClick();
    }
  };  

  return (
    <Nav>
      <NavList>
        <NavItem><NavLink href="#home" onClick={handleClick}>Home</NavLink></NavItem>
        <NavItem><NavLink href="#features" onClick={handleClick}>Features</NavLink></NavItem>
        <NavItem><NavLink href="#invest" onClick={handleClick}>Invest</NavLink></NavItem>
        <NavItem><NavLink href="#about" onClick={handleClick}>About</NavLink></NavItem>
        <NavItem><NavLink href="#contact" onClick={handleClick}>Contact</NavLink></NavItem>
      </NavList>
    </Nav>
  );
}

export default MainNav;
