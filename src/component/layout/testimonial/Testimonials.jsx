import React from 'react';
import TestimonialMessages from './testimonialMessages';
import TestimonialCard from './TestimonialCard';
import styled from 'styled-components';
import { Container } from '../../common/Styles';

const Wrapper = styled.section`
padding: 100px 0;
background-color: ${props => props.theme.colors.lightDark};
        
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

const SubText = styled.p`
color: ${props => props.theme.colors.darkLight};
max-width: 700px;
margin: 0 auto;
`;

const TestimonialsGrid = styled.div`
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 30px;
`;

function Testimonials() {
  return (
    <Wrapper>
      <Container>
        <SectionHeader>
          <Heading>What Our Investors Say</Heading>
          <SubText>
            Don't just take our word for it. Here's what our community has to say.
          </SubText>
        </SectionHeader>

        <TestimonialsGrid>
          {TestimonialMessages.map((message, index) => (
            <TestimonialCard
              key={index}
              author={message.author}
              text={message.text}
              joinedYear={message.joinedYear}
              gender={message.gender}
              jpgNumber={message.jpgNumber}
            />
          ))}
        </TestimonialsGrid>
      </Container>
    </Wrapper>
  );
}

export default Testimonials;
