import React from 'react';
import styled, {keyframes} from 'styled-components';
import { Container } from '../../common/Styles';
import Button from '../../atoms/Button';
  

const HeroSection = styled.section`
  padding: 180px 0 100px;
  position: relative;
  overflow: hidden;
`;



const HeroContent = styled.div`
display: flex;
align-items: center;
gap: 50px;

`;

const HeroText = styled.div`
flex: 1;
`;

const Title = styled.h1`
font-size: 3.5rem;
font-weight: 800;
line-height: ${props => props.theme.lineHeights.xs};
margin-bottom: 20px;
background: linear-gradient(90deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.secondary});
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;

`;

const Description = styled.p`
font-size: ${props => props.theme.fontSizes.lg};
color: ${props => props.theme.colors.darkLight};
margin-bottom: 30px;
max-width: 600px;
`;

const HeroButtons = styled.div`
display: flex;
gap: 20px;
margin-bottom: 40px;
`;

const ButtonPrimary = styled.a``;

const ButtonOutline = styled.a``;


const float = keyframes`
 0%, 100% { transform: translateY(0); }
50% { transform: translateY(-20px); }
`;
const Stats = styled.div`
display: flex;
gap: 30px;
`;

const StatItem = styled.div``;

const StatValue = styled.h3`
font-size: 2.5rem;
font-weight: 700;
color: ${props => props.theme.colors.primary};
margin-bottom: 5px;
`;

const StatLabel = styled.p`
color: ${props => props.theme.colors.darkLight};
font-size: ${props => props.theme.fontSizes.sm};
`;

const HeroImage = styled.div`
flex: 1;
position: relative;

`;

const Image = styled.img`
width: 100%;
max-width: 600px;
border-radius: 20px;
box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
animation: ${float} 6s ease-in-out infinite;

`;

function Hero() {
  return (


    <HeroSection>

      <Container>
        <HeroContent>
          <HeroText>
            <Title>Smart Crypto Investments Made Simple</Title>
            <Description>
              Join thousands of investors earning passive income through our automated crypto investment platform. Get up to 15% monthly returns with our proven strategies.
            </Description>

            <HeroButtons>
              {/* <ButtonPrimary href="#" className="btn btn-primary">Get Started</ButtonPrimary> */}
              <Button variant="primary" label="Get Started"></Button>
              <Button variant="outline" label="How It Works"></Button>
            </HeroButtons>

            <Stats>
              <StatItem>
                <StatValue>15K+</StatValue>
                <StatLabel>Active Investors</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>$42M+</StatValue>
                <StatLabel>Assets Managed</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>98%</StatValue>
                <StatLabel>Success Rate</StatLabel>
              </StatItem>
            </Stats>
          </HeroText>

          <HeroImage>
            <Image
              src="https://images.unsplash.com/photo-1639762681057-408e52192e55?q=80&w=1000"
              alt="Crypto Dashboard"
            />
          </HeroImage>
        </HeroContent>
      </Container>
    </HeroSection>
  );
}

export default Hero;
