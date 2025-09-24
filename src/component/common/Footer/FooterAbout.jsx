import React from 'react';
import styled from 'styled-components';
import FooterSocialLinks from './FooterSocialLinks.jsx';

const Column = styled.div``;

const Title = styled.h3`
font-size: ${props => props.theme.fontSizes.lg};
margin-bottom: 20px;
color: ${props => props.theme.colors.secondary};
`;

const Description = styled.p`
line-height: ${props => props.theme.lineHeights.md};
font-size: ${props => props.theme.fontSizes.sm};
`;

function FooterAbout() {
  return (
    <Column>
      <Title>WealthCrypto</Title>
      <Description>
        Making crypto investing accessible to everyone with automated, intelligent strategies.
      </Description>
      <FooterSocialLinks />
    </Column>
  );
}

export default FooterAbout;
