import React from 'react'
import Footer from '../component/common/Footer/Footer.jsx';
import Cta from '../component/layout/Cta.jsx';
import Testimonials from '../component/layout/testimonial/Testimonials.jsx';
import HomeFeatures from '../component/layout/features/HomeFeatures.jsx';
import Hero from '../component/layout/hero/Hero.jsx';
import HomeHeader from '../component/common/Header/home/HomeHeader.jsx';

function HomePage() {
  return (
    <>
    <HomeHeader/>
    
    <Hero/>

    <HomeFeatures/>

    <Testimonials/>

    <Cta/>

    <Footer />
    </>
    )
}

export default HomePage