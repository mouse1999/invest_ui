
import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
background: white;
border-radius: 15px;
padding: 30px;
box-shadow: ${props => props.theme.effects.shadow};
transition: ${props => props.theme.effects.transition};
border: 1px solid ${props => props.theme.colors.lightDark};

&:hover {
transform: translateY(-10px);
box-shadow: ${props => props.theme.effects.shadowHover};
border-color: ${props => props.theme.colors.primary};
}

`;

const IconWrapper = styled.div`
width: 60px;
height: 60px;
background: linear-gradient(135deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.secondary});
border-radius: 12px;
display: flex;
align-items: center;
justify-content: center;
margin-bottom: 20px;
color: white;
font-size: ${props => props.theme.fontSizes.xl};

`;

const Title = styled.h3`
font-size: ${props => props.theme.fontSizes.lg};
margin-bottom: 15px;
color: ${props => props.theme.colors.dark};
`;

const Description = styled.p`
color: ${props => props.theme.colors.darkLight};

`;

function FeatureCard({ subTitle, text, icon }) {
  return (
    <Card>
      <IconWrapper>
        {icon}
      </IconWrapper>
      <Title>{subTitle}</Title>
      <Description>{text}</Description>
    </Card>
  );
}

export default FeatureCard;
