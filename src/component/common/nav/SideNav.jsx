import React from 'react'

function SideNav() {
  return (
    <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
            <div class="logo">
                <i class="fas fa-coins"></i>
                WealthCrypto
            </div>
        </div>
        
        <ul class="sidebar-menu">
            <li><a href="#" class="active"><i class="fas fa-home"></i> Dashboard</a></li>
            <li><a href="#"><i class="fas fa-chart-line"></i> Portfolio</a></li>
            <li><a href="#"><i class="fas fa-wallet"></i> Wallet</a></li>
            <li><a href="#"><i class="fas fa-hand-holding-usd"></i> Investments</a></li>
            <li><a href="#"><i class="fas fa-exchange-alt"></i> Transactions</a></li>
            <li><a href="#"><i class="fas fa-users"></i> Referrals</a></li>
            <li><a href="#"><i class="fas fa-gift"></i> Rewards</a></li>
            <li><a href="#"><i class="fas fa-cog"></i> Settings</a></li>
        </ul>
    </aside>

  )
}

export default SideNav