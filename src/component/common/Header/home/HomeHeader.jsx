import React, { useRef, useState, useEffect } from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoins, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import MainNav from './MainNav';
import { Container } from '../../Styles';
import Button from '../../../atoms/Button';

const Header = styled.header`
  padding: 20px 0;
  position: fixed;
  width: 100%;
  top: 0;
  left: 0;
  z-index: 999;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: ${({ theme }) => theme.effects.shadow};
`;

const StyledContainer = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 15px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const DesktopNav = styled.div`
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenuButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: block;
    background: none;
    border: none;
    font-size: ${({ theme }) => theme.fontSizes.xl};
    cursor: pointer;
    color: ${({ theme }) => theme.colors.dark};
  }
`;

const MobileNavWrapper = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.light};
  z-index: 998;
  overflow: hidden;
  transform-origin: top;
  transition:
    height 0.3s ease,
    opacity 0.3s ease,
    transform 0.3s ease;
  display: flex;
  flex-direction: column;
  padding: 0;

  height: ${({ expandedHeight }) => expandedHeight}px;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-10px)')};

  @media (min-width: 769px) {
    display: none;
  }
`;

function HomeHeader() {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const navRef = useRef(null);

  const toggleMobileNav = () => {
    setShowMobileNav(prev => !prev);
  };

  useEffect(() => {
    if (navRef.current) {
      setNavHeight(showMobileNav ? navRef.current.scrollHeight : 0);
    }
  }, [showMobileNav]);

  return (
    <>
      <Header>
        <StyledContainer>
          <Logo href="#">
            <FontAwesomeIcon icon={faCoins} />
            WealthCrypto
          </Logo>

          <DesktopNav>
            <MainNav />
          </DesktopNav>

          <AuthButtons>
            <Button variant="outline" label="Login" />
            <Button variant="primary" label="Sign Up" />
          </AuthButtons>

          <MobileMenuButton
            onClick={toggleMobileNav}
            aria-label={showMobileNav ? 'Close menu' : 'Open menu'}
            >
          <FontAwesomeIcon icon={showMobileNav ? faXmark : faBars} />
          </MobileMenuButton>

        </StyledContainer>

        
        <MobileNavWrapper isOpen={showMobileNav} expandedHeight={navHeight}>
          <div ref={navRef}>
            <MainNav onLinkClick={() => setShowMobileNav(false)} />
          </div>
        </MobileNavWrapper>
      </Header>
    </>
  );
}

export default HomeHeader;
