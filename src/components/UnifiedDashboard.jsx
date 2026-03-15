/**
 * Unified Dashboard Component
 * Displays different dashboards based on user role
 */

import React, { useState, useEffect } from 'react';
import { useRole, useAuthStatus } from '../context/AdvancedAuthContext';
import { apiService } from '../services/apiService';

// Dashboard for Regular Users
const UserDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await apiService.dashboard.getUserDashboard();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="user-dashboard">
      <h1>My Dashboard</h1>
      
      <div className="dashboard-grid">
        {/* Balance Card */}
        <div className="card">
          <h3>Account Balance</h3>
          <p className="balance">${data?.balance || 0}</p>
        </div>

        {/* Bonus Card */}
        <div className="card">
          <h3>Available Bonus</h3>
          <p className="bonus">${data?.bonus || 0}</p>
        </div>

        {/* VIP Status */}
        <div className="card">
          <h3>VIP Status</h3>
          <p>{data?.vipLevel || 'Standard'}</p>
        </div>

        {/* Recent Bets */}
        <div className="card">
          <h3>Recent Bets</h3>
          <p>{data?.recentBetsCount || 0} bets</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button>Deposit</button>
        <button>Withdraw</button>
        <button>Place Bet</button>
        <button>View History</button>
      </div>

      {/* Recent Transactions */}
      <div className="transactions-section">
        <h2>Recent Transactions</h2>
        {data?.recentTransactions?.map(tx => (
          <div key={tx._id} className="transaction-item">
            <span>{tx.type}</span>
            <span>${tx.amount}</span>
            <span>{new Date(tx.date).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Dashboard for Affiliates
const AffiliateDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await apiService.dashboard.getAffiliateDashboard();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="affiliate-dashboard">
      <h1>Affiliate Dashboard</h1>

      <div className="dashboard-grid">
        {/* Total Earnings */}
        <div className="card">
          <h3>Total Earnings</h3>
          <p className="amount">${data?.totalEarnings || 0}</p>
        </div>

        {/* Active Referrals */}
        <div className="card">
          <h3>Active Referrals</h3>
          <p>{data?.activeReferrals || 0}</p>
        </div>

        {/* Conversion Rate */}
        <div className="card">
          <h3>Conversion Rate</h3>
          <p>{data?.conversionRate || 0}%</p>
        </div>

        {/* Pending Payouts */}
        <div className="card">
          <h3>Pending Payouts</h3>
          <p className="pending">${data?.pendingPayouts || 0}</p>
        </div>

        {/* Commissions This Month */}
        <div className="card">
          <h3>This Month</h3>
          <p>${data?.monthlyCommissions || 0}</p>
        </div>

        {/* Referral Link */}
        <div className="card">
          <h3>Your Referral Link</h3>
          <input readOnly value={data?.referralLink} />
          <button onClick={() => navigator.clipboard.writeText(data?.referralLink)}>
            Copy
          </button>
        </div>
      </div>

      {/* Member Management */}
      <div className="members-section">
        <h2>Top Referrals</h2>
        <table>
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name</th>
              <th>Joins</th>
              <th>Revenue</th>
              <th>Commission</th>
            </tr>
          </thead>
          <tbody>
            {data?.topMembers?.map(member => (
              <tr key={member._id}>
                <td>{member.userId}</td>
                <td>{member.name}</td>
                <td>{member.joinDate}</td>
                <td>${member.revenue}</td>
                <td>${member.commission}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Dashboard for Agents
const AgentDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await apiService.dashboard.getAgentDashboard();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="agent-dashboard">
      <h1>Agent Dashboard</h1>

      <div className="dashboard-grid">
        {/* Total Users */}
        <div className="card">
          <h3>Total Users</h3>
          <p>{data?.totalUsers || 0}</p>
        </div>

        {/* Active Users */}
        <div className="card">
          <h3>Active Users</h3>
          <p>{data?.activeUsers || 0}</p>
        </div>

        {/* Total Deposits */}
        <div className="card">
          <h3>Total Deposits</h3>
          <p>${data?.totalDeposits || 0}</p>
        </div>

        {/* Total Withdrawals */}
        <div className="card">
          <h3>Total Withdrawals</h3>
          <p>${data?.totalWithdrawals || 0}</p>
        </div>

        {/* Agent Commission */}
        <div className="card">
          <h3>Agent Commission</h3>
          <p>${data?.agentCommission || 0}</p>
        </div>

        {/* Net Revenue */}
        <div className="card">
          <h3>Net Revenue</h3>
          <p>${data?.netRevenue || 0}</p>
        </div>
      </div>

      {/* User Management */}
      <div className="users-section">
        <h2>Agent Users</h2>
        <table>
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Balance</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.users?.map(user => (
              <tr key={user._id}>
                <td>{user.userId}</td>
                <td>{user.name}</td>
                <td>${user.balance}</td>
                <td>{user.isActive ? 'Active' : 'Inactive'}</td>
                <td>
                  <button>View</button>
                  <button>Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Dashboard for Admins
const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await apiService.dashboard.getAdminDashboard();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="dashboard-grid">
        {/* Total Platform Revenue */}
        <div className="card">
          <h3>Platform Revenue</h3>
          <p className="revenue">${data?.totalRevenue || 0}</p>
        </div>

        {/* Total Users */}
        <div className="card">
          <h3>Total Users</h3>
          <p>{data?.totalUsers || 0}</p>
        </div>

        {/* Active Affiliates */}
        <div className="card">
          <h3>Active Affiliates</h3>
          <p>{data?.activeAffiliates || 0}</p>
        </div>

        {/* Active Agents */}
        <div className="card">
          <h3>Active Agents</h3>
          <p>{data?.activeAgents || 0}</p>
        </div>

        {/* Pending Transactions */}
        <div className="card">
          <h3>Pending Transactions</h3>
          <p>{data?.pendingTransactions || 0}</p>
        </div>

        {/* System Health */}
        <div className="card">
          <h3>System Status</h3>
          <p className="healthy">{data?.systemHealth || 'Healthy'}</p>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="analytics-section">
        <h2>System Analytics</h2>
        <div className="analytics-grid">
          <div>
            <h4>Daily Active Users</h4>
            <canvas id="dau-chart"></canvas>
          </div>
          <div>
            <h4>Revenue Trend</h4>
            <canvas id="revenue-chart"></canvas>
          </div>
          <div>
            <h4>Transaction Volume</h4>
            <canvas id="transaction-chart"></canvas>
          </div>
        </div>
      </div>

      {/* Recent Actions */}
      <div className="actions-section">
        <h2>Recent Admin Actions</h2>
        <table>
          <thead>
            <tr>
              <th>Admin</th>
              <th>Action</th>
              <th>Target</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {data?.recentActions?.map(action => (
              <tr key={action._id}>
                <td>{action.adminName}</td>
                <td>{action.action}</td>
                <td>{action.target}</td>
                <td>{new Date(action.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Main Dashboard Component
const UnifiedDashboard = () => {
  const { isAdmin, isSubAdmin, isAgent, isAffiliate, isUser } = useRole();
  const { loading } = useAuthStatus();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  if (isSubAdmin) {
    return <AdminDashboard />;
  }

  if (isAgent) {
    return <AgentDashboard />;
  }

  if (isAffiliate) {
    return <AffiliateDashboard />;
  }

  if (isUser) {
    return <UserDashboard />;
  }

  return <div>No dashboard available for your role</div>;
};

export {
  UnifiedDashboard,
  UserDashboard,
  AffiliateDashboard,
  AgentDashboard,
  AdminDashboard
};

export default UnifiedDashboard;
