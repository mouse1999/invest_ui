import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTwitter,
  faFacebookF,
  faLinkedinIn,
  faInstagram
} from '@fortawesome/free-brands-svg-icons';


const SocialLinksWrapper = styled.div`
display: flex;
gap: 15px;
margin-top: 20px;
`;

const SocialLink = styled.a`
width: 40px;
height: 40px;
border-radius: 50%;
background: rgba(255, 255, 255, 0.1);
display: flex;
align-items: center;
justify-content: center;
transition: ${props => props.theme.effects.transition};
&:hover {
  background: ${props => props.theme.colors.primary};
  transform: translateY(-3px);
}
`;

const FooterSocialLinks = () => (
  <SocialLinksWrapper>
    <SocialLink href="#" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faTwitter}  color='rgb(255, 255, 255)' /></SocialLink>
    <SocialLink href="#" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faFacebookF} color='rgb(255, 255, 255)' /></SocialLink>
    <SocialLink href="#" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faLinkedinIn} color='rgb(255, 255, 255)' /></SocialLink>
    <SocialLink href="#" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faInstagram} color='rgb(255, 255, 255)' /></SocialLink>
  </SocialLinksWrapper>
);

export default FooterSocialLinks;
