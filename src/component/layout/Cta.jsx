import React from 'react';
import styled from 'styled-components';
import { Container } from '../common/Styles';
import Button from '../atoms/Button';

const CtaWrapper = styled.section`
padding: 100px 0;
background: linear-gradient(135deg, ${(props => props.theme.colors.primary)}, ${(props => props.theme.colors.secondary)});
color: white;
text-align: center;
`;

const Heading = styled.h2`
font-size: ${(props => props.theme.fontSizes.xxl)};
margin-bottom: 20px;
`;

const Text = styled.p`
max-width: 700px;
margin: 0 auto 30px;
opacity: 0.9;

`;

// const Button = styled.a``;

function Cta() {
  return (
    <CtaWrapper>
      <Container>
        <Heading>Ready to Grow Your Crypto Wealth?</Heading>
        <Text>Join thousands of investors earning passive income with our platform. Start with as little as $100.</Text>
        <Button variant="outline" label="Get Started in 2 Minutes" />
      </Container>
    </CtaWrapper>
  );
}

export default Cta;
