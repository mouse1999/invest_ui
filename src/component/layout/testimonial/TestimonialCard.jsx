import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
 background: white;
border-radius: 15px;
padding: 30px;
box-shadow: ${props => props.theme.effects.shadow};
transition: ${props => props.theme.effects.transition};

`;

const Header = styled.div`
display: flex;
align-items: center;
margin-bottom: 20px;
`;

const Avatar = styled.img`
 width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
`;

const AuthorInfo = styled.div``;

const AuthorName = styled.h4`
 font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.dark};
`;

const JoinedYear = styled.p`
  color: ${props => props.theme.colors.darkLight};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const Rating = styled.div`
color: ${props => props.theme.colors.warning};
margin-bottom: 15px;
`;

const Text = styled.p`
color: ${props => props.theme.colors.dark};
font-style: italic;
`;

function TestimonialCard({ author, joinedYear, text, gender, jpgNumber }) {

  const imgUrl = `https://randomuser.me/api/portraits/${gender}/${jpgNumber}.jpg`;
 
  return (
    <Card>
      <Header>
        <Avatar
          src={imgUrl}
          alt={author}
        />
        <AuthorInfo>
          <AuthorName>{author}</AuthorName>
          <JoinedYear>Investor since {joinedYear}</JoinedYear>
        </AuthorInfo>
      </Header>

      <Rating>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
        <i className="fas fa-star"></i>
      </Rating>

      <Text>{text}</Text>
    </Card>
  );
}

export default TestimonialCard;
