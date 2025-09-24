import React from 'react'
import styled, {css} from 'styled-components'
import { Link } from 'react-router-dom';




const BaseButtonStyles = css`
  padding: 20px 30px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: ${props => props.theme.effects.transition};
  text-decoration: none;
  display: inline-block;
  border: none;
  font-family: ${(props) => props.theme.fonts.main}; 
`;


const PrimaryButtonStyles = css`
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  border: 1px solid ${(props) => props.theme.colors.primary};
  box-shadow: 0 4px 6px -1px hsla(0, 0.00%, 0.00%, 0.10), 0 2px 4px -1px rgba(0, 0, 0, 0.06); 

  &:hover {

    background-color: ${(props) => {
      
      const color = props.theme.colors.primary;
      if (color === '#4c51bf') return '#3c429e'; // Darker indigo for light theme
      if (color === '#667eea') return '#5268c7'; // Darker lighter-indigo for dark theme
      return color; // Fallback
    }};
    border-color: ${(props) => {
      const color = props.theme.colors.primary;
      if (color === '#4c51bf') return '#3c429e';
      if (color === '#667eea') return '#5268c7';
      return color;
    }};
    transform: translateY(-2px); 
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); 
  }
`;


const OutlineButtonStyles = css`
  background-color: white;
  color: ${(props) => props.theme.colors.primary};
  border: 2px solid ${(props) => props.theme.colors.primary};

  &:hover {
    background-color: ${(props) => props.theme.colors.primary};
    color: white;
    transform: ${props => props.theme.effects.transition};
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
`;

const MobileMenuButtonStyles = css`
  padding: 0.5rem;
  border-radius: 50%;
  background-color: transparent;
  color: ${(props) => props.theme.colors.text}; 
  border: none;
  font-size: 1.5rem; 
  display: flex; /* Ensure icon is centered */
  align-items: center;
  justify-content: center;
  width: 40px; /* Fixed width for circular button */
  height: 40px; /* Fixed height for circular button */

  &:hover {
    background-color: rgba(0, 0, 0, 0.1); /* Subtle hover background */
  }
`;


// Styled component for a <button> element
const StyledButton = styled.button`
  ${BaseButtonStyles}

  ${(props) =>
    props.variant === 'primary' &&
    css`
      ${PrimaryButtonStyles}
    `}

  ${(props) =>
    props.variant === 'outline' &&
    css`
      ${OutlineButtonStyles}
    `}

  ${(props) =>
    props.variant === 'mobile' &&
    css`
      ${MobileMenuButtonStyles}
    `}
`;


const StyledLinkButton = styled(Link)`
  ${BaseButtonStyles}

  ${(props) =>
    props.variant === 'primary' &&
    css`
      ${PrimaryButtonStyles}
    `}

  ${(props) =>
    props.variant === 'outline' &&
    css`
      ${OutlineButtonStyles}
    `}
`;


function Button({ label, variant, as }) {
  if (as === 'a') {
    return (
      <StyledLinkButton variant={variant}>
        {label}
      </StyledLinkButton>
    );
  }
  
  return (
    <StyledButton variant={variant} >
      {label}
    </StyledButton>
  );
}

export default Button