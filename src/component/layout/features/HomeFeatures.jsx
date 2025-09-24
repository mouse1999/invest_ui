import React from 'react';
import styled from 'styled-components';
import HomeFeaturesInfo, { HomeFeatureHeaderMessage } from './HomeFeaturesInfo';
import FeatureCard from './FeatureCard';
import {Container} from '../../common/Styles';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShieldAlt,
  faChartLine,
  faHandHoldingUsd,
  faUserTie,
  faMobileAlt,
  faLock
} from '@fortawesome/free-solid-svg-icons';



const Features = styled.section`
padding: 100px 0;
background-color: white;
`;

const SectionHeader = styled.div`
 text-align: center;
margin-bottom: 60px;
`;

const Heading = styled.h2`
font-size: ${props => props.theme.fontSizes.xxl};
margin-bottom: 15px;
color: ${props => props.theme.colors.dark};
`;

const Subtext = styled.p`
color: ${props => props.theme.colors.darkLight};
max-width: 700px;
margin: 0 auto;

`;

const FeaturesGrid = styled.div`
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 30px;

`;


const fontIcon = {
  faShieldAlt,
  faChartLine,
  faHandHoldingUsd,
  faUserTie,
  faMobileAlt,
  faLock
};

const iconToUse = (icon) => {
  return fontIcon[icon] || faShieldAlt; 
};

function HomeFeatures() {
  return (
    <Features>
    <Container>
      <SectionHeader>
        <Heading>{HomeFeatureHeaderMessage.title}</Heading>
        <Subtext>{HomeFeatureHeaderMessage.message}</Subtext>
      </SectionHeader>

      <FeaturesGrid>
        {HomeFeaturesInfo.map((info, index) => (
          <FeatureCard
            key={index}
            subTitle={info.subTitle}
            text={info.text}
            icon={<FontAwesomeIcon icon={iconToUse(info.icon)} />}
          />
        ))}
      </FeaturesGrid>
    </Container>
  </Features>
  );
}

export default HomeFeatures;
