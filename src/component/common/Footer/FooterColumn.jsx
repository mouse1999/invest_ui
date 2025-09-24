import React from 'react';
import styled from 'styled-components';



const Column = styled.div``;

const Title = styled.h3`
ont-size: ${props => props.theme.fontSizes.lg};
margin-bottom: 20px;
color: ${props => props.theme.colors.secondary};

`;

const List = styled.ul`
list-style: none;
`;

const ListItem = styled.li`
margin-bottom: 10px;
font-size: ${props => props.theme.fontSizes.sm};


`;

const StyledLink = styled.a`
color: rgba(255, 255, 255, 0.7);
text-decoration: none;
transition: ${props => props.theme.effects.transition};
&:hover {
  color: white;
}
`;

function FooterColumn({ title, links }) {
  return (
    <Column>
      <Title>{title}</Title>
      <List>
        {links.map((link, index) => (
          <ListItem key={index}>
            <StyledLink href='#'>{link}</StyledLink>
          </ListItem>
        ))}
      </List>
    </Column>
  );
}

export default FooterColumn;
