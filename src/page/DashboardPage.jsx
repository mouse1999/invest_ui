import React from 'react'
import SideNav from '../component/common/nav/SideNav'
import TopNav from '../component/common/nav/TopNav'

function DashboardPage() {
  return (
    <>
      <div class="theme-switch-container">
        <i class="fas fa-moon theme-icon"></i>
        <label class="theme-switch">
            <input type="checkbox" id="themeToggle"/>
            <span class="slider"></span>
        </label>
        <i class="fas fa-sun theme-icon"></i>
    </div>

    {/* <!-- Mobile Menu Toggle --> */}
    <button class="menu-toggle" id="menuToggle">
        <i class="fas fa-bars"></i>
    </button>
    
    {/* <!-- Sidebar --> */}
    <SideNav/>

    {/* <!-- Main Content --> */}
    <main class="main-content" id="mainContent">
        {/* <!-- Top Navigation --> */}
        <TopNav/>
        
        {/* <!-- Dashboard Grid --> */}
        <div class="dashboard-grid">
         {/* <!-- Balance Card --> */}
            <div class="balance-card">
                <div class="balance-header">
                    <div class="balance-title">Total Balance</div>
                    <i class="fas fa-eye-slash"></i>
                </div>
                
                <div class="balance-amount">$24,589.42</div>
                
                <div class="balance-change positive">
                    <i class="fas fa-arrow-up"></i>
                    +12.5% (30d)
                </div>
                
                <div class="balance-actions">
                    <a href="#" class="btn btn-outline-light">
                        <i class="fas fa-plus"></i> Deposit
                    </a>
                    <a href="#" class="btn btn-outline-light">
                        <i class="fas fa-arrow-right"></i> Withdraw
                    </a>
                </div>
            </div>
            
            {/* <!-- Earnings Card --> */}
            <div class="stats-card earnings">
                <div class="card-header">
                    <div class="card-title">Monthly Earnings</div>
                    <i class="fas fa-info-circle"></i>
                </div>
                
                <div class="card-value">$1,245.80</div>
                
                <div class="card-change positive">
                    <i class="fas fa-arrow-up"></i>
                    +8.2% from last month
                </div>
                
                <div class="card-icon">
                    <i class="fas fa-coins"></i>
                </div>
            </div>
            
            {/* <!-- Invested Card --> */}
            <div class="stats-card invested">
                <div class="card-header">
                    <div class="card-title">Total Invested</div>
                    <i class="fas fa-info-circle"></i>
                </div>
                
                <div class="card-value">$15,000.00</div>
                
                <div class="card-change positive">
                    <i class="fas fa-arrow-up"></i>
                    +15% from last month
                </div>
                
                <div class="card-icon">
                    <i class="fas fa-chart-line"></i>
                </div>
            </div>
            
            {/* <!-- Chart Card --> */}
            <div class="chart-card">
                <div class="chart-header">
                    <div class="chart-title">Portfolio Performance</div>
                    
                    <div class="chart-period">
                        <button class="period-btn">24h</button>
                        <button class="period-btn">7d</button>
                        <button class="period-btn active">30d</button>
                        <button class="period-btn">90d</button>
                        <button class="period-btn">1y</button>
                    </div>
                </div>
                
                <div class="chart-container">
                    <canvas id="portfolioChart"></canvas>
                </div>
            </div>
            
            {/* <!-- Transactions Card --> */}
            <div class="transactions-card">
                <div class="transactions-header">
                    <div class="transactions-title">Recent Transactions</div>
                    <a href="#" class="view-all">
                        View All <i class="fas fa-chevron-right"></i>
                    </a>
                </div>
                
                <ul class="transactions-list">
                    <li class="transaction-item">
                        <div class="transaction-info">
                            <div class="transaction-icon deposit">
                                <i class="fas fa-arrow-down"></i>
                            </div>
                            <div class="transaction-details">
                                <h4>Deposit</h4>
                                <p>Today, 10:45 AM</p>
                            </div>
                        </div>
                        <div class="transaction-amount">
                            <div class="amount">+$2,000.00</div>
                            <div class="status completed">
                                <i class="fas fa-check-circle"></i> Completed
                            </div>
                        </div>
                    </li>
                    
                    <li class="transaction-item">
                        <div class="transaction-info">
                            <div class="transaction-icon earning">
                                <i class="fas fa-coins"></i>
                            </div>
                            <div class="transaction-details">
                                <h4>Daily Earnings</h4>
                                <p>Today, 8:00 AM</p>
                            </div>
                        </div>
                        <div class="transaction-amount">
                            <div class="amount">+$42.50</div>
                            <div class="status completed">
                                <i class="fas fa-check-circle"></i> Completed
                            </div>
                        </div>
                    </li>
                    
                    <li class="transaction-item">
                        <div class="transaction-info">
                            <div class="transaction-icon withdrawal">
                                <i class="fas fa-arrow-up"></i>
                            </div>
                            <div class="transaction-details">
                                <h4>Withdrawal</h4>
                                <p>Yesterday, 3:22 PM</p>
                            </div>
                        </div>
                        <div class="transaction-amount">
                            <div class="amount">-$500.00</div>
                            <div class="status completed">
                                <i class="fas fa-check-circle"></i> Completed
                            </div>
                        </div>
                    </li>
                    
                    <li class="transaction-item">
                        <div class="transaction-info">
                            <div class="transaction-icon earning">
                                <i class="fas fa-coins"></i>
                            </div>
                            <div class="transaction-details">
                                <h4>Referral Bonus</h4>
                                <p>Yesterday, 12:30 PM</p>
                            </div>
                        </div>
                        <div class="transaction-amount">
                            <div class="amount">+$25.00</div>
                            <div class="status completed">
                                <i class="fas fa-check-circle"></i> Completed
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
            
            {/* <!-- Assets Card --> */}
            <div class="assets-card">
                <div class="assets-header">
                    <div class="assets-title">Your Assets</div>
                    <div class="assets-search">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Search assets..."/>
                    </div>
                </div>
                
                <ul class="assets-list">
                    <li class="asset-item">
                        <div class="asset-info">
                            <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" alt="Bitcoin" class="asset-icon"/>
                            <div class="asset-name">Bitcoin</div>
                        </div>
                        <div class="asset-amount">
                            <div class="value">0.42 BTC</div>
                            <div class="change positive">
                                <i class="fas fa-arrow-up"></i> +5.2%
                            </div>
                        </div>
                    </li>
                    
                    <li class="asset-item">
                        <div class="asset-info">
                            <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" alt="Ethereum" class="asset-icon"/>
                            <div class="asset-name">Ethereum</div>
                        </div>
                        <div class="asset-amount">
                            <div class="value">3.8 ETH</div>
                            <div class="change positive">
                                <i class="fas fa-arrow-up"></i> +2.1%
                            </div>
                        </div>
                    </li>
                    
                    <li class="asset-item">
                        <div class="asset-info">
                            <img src="https://cryptologos.cc/logos/bnb-bnb-logo.png" alt="BNB" class="asset-icon"/>
                            <div class="asset-name">BNB</div>
                        </div>
                        <div class="asset-amount">
                            <div class="value">12.5 BNB</div>
                            <div class="change negative">
                                <i class="fas fa-arrow-down"></i> -1.3%
                            </div>
                        </div>
                    </li>
                    
                    <li class="asset-item">
                        <div class="asset-info">
                            <img src="https://cryptologos.cc/logos/usd-coin-usdc-logo.png" alt="USDC" class="asset-icon"/>
                            <div class="asset-name">USDC</div>
                        </div>
                        <div class="asset-amount">
                            <div class="value">5,000 USDC</div>
                            <div class="change">
                                <i class="fas fa-minus"></i> 0.0%
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
            
            {/* <!-- Quick Actions --> */}
            <div class="quick-actions">
                <div class="actions-title">Quick Actions</div>
                
                <div class="actions-grid">
                    <button class="action-btn">
                        <i class="fas fa-plus"></i>
                        <span>Deposit</span>
                    </button>
                    
                    <button class="action-btn">
                        <i class="fas fa-arrow-right"></i>
                        <span>Withdraw</span>
                    </button>
                    
                    <button class="action-btn">
                        <i class="fas fa-exchange-alt"></i>
                        <span>Swap</span>
                    </button>
                    
                    <button class="action-btn">
                        <i class="fas fa-gift"></i>
                        <span>Rewards</span>
                    </button>
                    
                    <button class="action-btn">
                        <i class="fas fa-users"></i>
                        <span>Refer</span>
                    </button>
                    
                    <button class="action-btn">
                        <i class="fas fa-chart-pie"></i>
                        <span>Invest</span>
                    </button>
                </div>
            </div>
        </div>
    </main>

    
    </>
  )
}

export default DashboardPage