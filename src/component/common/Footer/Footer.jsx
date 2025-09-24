import React from 'react';
import styled from 'styled-components';
import FooterAbout from './FooterAbout';
import FooterColumn from './FooterColumn';
import footerSections from './FooterInfo';
import { Container } from '../Styles';

// Styled components with empty styles
const FooterWrapper = styled.footer`
background-color: ${props => props.theme.colors.dark};
color: white;
padding: 60px 0 20px;
`;

const FooterGrid = styled.div`

display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: 40px;
margin-bottom: 40px;
`;

const Copyright = styled.div`
text-align: center;
padding-top: 20px;
border-top: 1px solid rgba(255, 255, 255, 0.1);
color: rgba(255, 255, 255, 0.5);
font-size: ${props => props.theme.fontSizes.sm};
`;

const CopyrightText = styled.p``;

function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <FooterGrid>
          <FooterAbout />
          {footerSections.map((section, index) => (
            <FooterColumn
              key={index}
              title={section.title}
              links={section.links}
            />
          ))}
        </FooterGrid>
        <Copyright>
          <CopyrightText>&copy; 2023 WealthCrypto. All rights reserved.</CopyrightText>
        </Copyright>
      </Container>
    </FooterWrapper>
  );
}


export default Footer;
