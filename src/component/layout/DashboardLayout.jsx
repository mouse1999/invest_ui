import React, { Children } from 'react'
import SideNav from '../common/nav/SideNav'
import styled from 'styled-components'

const PageWrapper = styled.div`
`;

function DashboardLayout() {
  return (
    <>
    <SideNav/>

    <MainContent>
      <TopNav/>
      <PageWrapper>
        {Children}
      </PageWrapper>

    </MainContent>
    
    
    </>
  )
}

export default DashboardLayout