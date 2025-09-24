import React from 'react'

function TopNav() {
  return (
    <div class="top-nav">
            <div class="page-title">
                <h1>Dashboard</h1>
                <p>Welcome back, Michael! Here's your portfolio summary.</p>
            </div>
            
            <div class="user-menu">
                <div class="notifications">
                    <i class="fas fa-bell"></i>
                    <span class="badge">3</span>
                </div>
                
                <div class="user-profile">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" class="user-avatar"/>
                    <span class="user-name">Michael T.</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
            </div>
        </div>
  )
}

export default TopNav