/**
 * Frontend API Service Layer
 * Comprehensive API client with error handling, token management, and request/response interceptors
 * 
 * Usage:
 *   import { apiService } from './services/apiService'
 *   const user = await apiService.get('/user/profile')
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class APIService {
  constructor(baseURL) {
    this.baseURL = baseURL;
    this.token = this.getStoredToken();
    this.headers = {
      'Content-Type': 'application/json'
    };
  }

  /**
   * Get stored token from localStorage
   */
  getStoredToken() {
    try {
      return localStorage.getItem('authToken');
    } catch (error) {
      console.error('Error getting stored token:', error);
      return null;
    }
  }

  /**
   * Set token in localStorage and headers
   */
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('authToken', token);
      this.headers['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('authToken');
      delete this.headers['Authorization'];
    }
  }

  /**
   * Clear token
   */
  clearToken() {
    this.setToken(null);
  }

  /**
   * Make HTTP request with error handling
   */
  async request(method, url, data = null, config = {}) {
    const fullURL = `${this.baseURL}${url}`;
    
    const options = {
      method,
      headers: { ...this.headers, ...config.headers },
      ...config
    };

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(fullURL, options);
      
      // Handle unauthorized (401) - token expired
      if (response.status === 401) {
        this.clearToken();
        // Dispatch custom event for logout
        window.dispatchEvent(new CustomEvent('unauthorized'));
      }

      const responseData = await response.json().catch(() => ({}));

      if (!response.ok) {
        const error = new Error(responseData.message || `HTTP ${response.status}`);
        error.status = response.status;
        error.data = responseData;
        throw error;
      }

      return responseData;
    } catch (error) {
      console.error(`API Error [${method} ${url}]:`, error);
      throw error;
    }
  }

  // ============================================================
  // AUTH ENDPOINTS
  // ============================================================

  auth = {
    register: (userData) => this.request('POST', '/auth/register', userData),
    login: (credentials) => this.request('POST', '/auth/login', credentials),
    refreshToken: () => this.request('POST', '/auth/refresh-token'),
    logout: () => this.request('POST', '/auth/logout'),
    forgotPassword: (email) => this.request('POST', '/auth/forgot-password', { email }),
    resetPassword: (token, newPassword) => 
      this.request('POST', '/auth/reset-password', { token, newPassword }),
    verifyEmail: (token) => this.request('POST', '/auth/verify-email', { token }),
    verifyOTP: (email, otp) => this.request('POST', '/auth/verify-otp', { email, otp }),

    // Affiliate Auth
    affiliateRegister: (data) => this.request('POST', '/auth/affiliate/register', data),
    affiliateLogin: (credentials) => this.request('POST', '/auth/affiliate/login', credentials),

    // Agent Auth
    agentRegister: (data) => this.request('POST', '/auth/agent/register', data),
    agentLogin: (credentials) => this.request('POST', '/auth/agent/login', credentials),

    // Check current session
    checkAuth: () => this.request('GET', '/auth/check')
  };

  // ============================================================
  // USER ENDPOINTS
  // ============================================================

  user = {
    getProfile: () => this.request('GET', '/user/profile'),
    updateProfile: (data) => this.request('PUT', '/user/profile', data),
    getUserDetails: () => this.request('GET', '/user/details'),
    updateName: (name) => this.request('PUT', '/user/update-name', { name }),
    updatePassword: (oldPassword, newPassword) => 
      this.request('PUT', '/user/update-password', { oldPassword, newPassword }),
    updateBirthday: (birthday) => this.request('PUT', '/user/update-birthday', { birthday }),
    
    // Verification
    sendEmailOTP: () => this.request('POST', '/user/send-email-otp'),
    sendPhoneOTP: (phone) => this.request('POST', '/user/send-phone-otp', { phone }),
    verifyPhone: (otp) => this.request('POST', '/user/verify-phone', { otp }),
    verifyEmail: (token) => this.request('POST', '/user/verify-email', { token }),

    // Referrals
    getReferrals: () => this.request('GET', '/user/referrals'),
    getReferralCode: () => this.request('GET', '/user/referral-code'),

    // Wallet
    getBalance: () => this.request('GET', '/user/balance'),
    getWallet: () => this.request('GET', '/user/wallet')
  };

  // ============================================================
  // TRANSACTION ENDPOINTS
  // ============================================================

  transactions = {
    getAll: (filters = {}) => this.request('GET', '/transactions', null, { 
      params: new URLSearchParams(filters).toString() 
    }),
    getOne: (id) => this.request('GET', `/transactions/${id}`),
    search: (query) => this.request('POST', '/transactions/search', query),

    // Deposits
    createDeposit: (data) => this.request('POST', '/deposits', data),
    getDeposits: () => this.request('GET', '/deposits'),
    getDeposit: (id) => this.request('GET', `/deposits/${id}`),

    // Withdrawals
    requestWithdrawal: (data) => this.request('POST', '/withdrawals', data),
    getWithdrawals: () => this.request('GET', '/withdrawals'),
    getWithdrawal: (id) => this.request('GET', `/withdrawals/${id}`),
    checkWithdrawalEligibility: () => this.request('POST', '/withdrawals/check-eligibility')
  };

  // ============================================================
  // GAMES & BETTING ENDPOINTS
  // ============================================================

  games = {
    getAll: (filters = {}) => this.request('GET', '/games', null, { 
      params: new URLSearchParams(filters).toString() 
    }),
    getDetails: (gameId) => this.request('GET', `/games/${gameId}`),
    getHistory: (gameId) => this.request('GET', `/games/${gameId}/history`)
  };

  betting = {
    placeBet: (betData) => this.request('POST', '/bets', betData),
    getBets: () => this.request('GET', '/bets'),
    getBetDetails: (betId) => this.request('GET', `/bets/${betId}`),
    getBettingHistory: (filters = {}) => this.request('GET', '/betting-history', null, { 
      params: new URLSearchParams(filters).toString() 
    })
  };

  // ============================================================
  // DASHBOARD ENDPOINTS
  // ============================================================

  dashboard = {
    getUserDashboard: () => this.request('GET', '/dashboard/user'),
    getStats: () => this.request('GET', '/dashboard/stats'),
    
    // Affiliate
    getAffiliateDashboard: () => this.request('GET', '/dashboard/affiliate'),
    getAffiliateMembersStats: () => this.request('GET', '/dashboard/affiliate/members'),
    getAffiliateEarnings: (filters = {}) => this.request('GET', '/dashboard/affiliate/earnings', null, { 
      params: new URLSearchParams(filters).toString() 
    }),

    // Agent
    getAgentDashboard: () => this.request('GET', '/dashboard/agent'),
    getAgentUsers: () => this.request('GET', '/dashboard/agent/users'),

    // Admin
    getAdminDashboard: () => this.request('GET', '/dashboard/admin'),
    getAnalytics: (filters = {}) => this.request('GET', '/dashboard/admin/analytics', null, { 
      params: new URLSearchParams(filters).toString() 
    })
  };

  // ============================================================
  // KYC ENDPOINTS
  // ============================================================

  kyc = {
    submit: (kycData) => this.request('POST', '/kyc/submit', kycData),
    getStatus: () => this.request('GET', '/kyc/status'),
    update: (kycData) => this.request('PUT', '/kyc/update', kycData),
    list: () => this.request('GET', '/kyc/list'),
    approve: (id) => this.request('PUT', `/kyc/${id}/approve`, {}),
    reject: (id, reason) => this.request('PUT', `/kyc/${id}/reject`, { reason })
  };

  // ============================================================
  // BONUS & PROMO ENDPOINTS
  // ============================================================

  bonuses = {
    getAll: () => this.request('GET', '/bonuses'),
    claim: (bonusId) => this.request('POST', '/bonuses/claim', { bonusId }),
    getUserBonuses: () => this.request('GET', '/bonuses/user')
  };

  promotions = {
    getAll: () => this.request('GET', '/promotions'),
    getDetails: (id) => this.request('GET', `/promotions/${id}`)
  };

  // ============================================================
  // AFFILIATE ENDPOINTS
  // ============================================================

  affiliates = {
    getProfile: () => this.request('GET', '/affiliates/profile'),
    updateProfile: (data) => this.request('PUT', '/affiliates/profile', data),
    searchMembers: (query) => this.request('GET', '/affiliates/members', null, { 
      params: new URLSearchParams({ q: query }).toString() 
    }),
    getCommissions: () => this.request('GET', '/affiliates/commissions'),
    getEarnings: () => this.request('GET', '/affiliates/earnings'),
    exportMembers: () => this.request('POST', '/affiliates/export-members', {}),
    list: () => this.request('GET', '/affiliates/list')
  };

  // ============================================================
  // AGENT ENDPOINTS
  // ============================================================

  agents = {
    getProfile: () => this.request('GET', '/agents/profile'),
    updateProfile: (data) => this.request('PUT', '/agents/profile', data),
    getUsers: () => this.request('GET', '/agents/users'),
    getTransactions: () => this.request('GET', '/agents/transactions'),
    getDeposits: () => this.request('GET', '/agents/deposits'),
    getWithdrawals: () => this.request('GET', '/agents/withdrawals'),
    getEarnings: () => this.request('GET', '/agents/earnings'),
    list: () => this.request('GET', '/agents/list')
  };

  // ============================================================
  // ADMIN ENDPOINTS
  // ============================================================

  admin = {
    // Users
    getUsers: (filters = {}) => this.request('GET', '/admin/users', null, { 
      params: new URLSearchParams(filters).toString() 
    }),
    updateUser: (id, data) => this.request('PUT', `/admin/users/${id}`, data),
    deleteUser: (id) => this.request('DELETE', `/admin/users/${id}`),
    banUser: (id, reason) => this.request('POST', `/admin/users/${id}/ban`, { reason }),
    unbanUser: (id) => this.request('POST', `/admin/users/${id}/unban`, {}),

    // Transactions
    getTransactions: (filters = {}) => this.request('GET', '/admin/transactions', null, { 
      params: new URLSearchParams(filters).toString() 
    }),
    approveTransaction: (id) => this.request('POST', `/admin/transactions/${id}/approve`, {}),
    rejectTransaction: (id, reason) => this.request('POST', `/admin/transactions/${id}/reject`, { reason }),
    refundTransaction: (id) => this.request('POST', `/admin/transactions/${id}/refund`, {}),

    // Promotions
    createPromotion: (data) => this.request('POST', '/admin/promotions', data),
    updatePromotion: (id, data) => this.request('PUT', `/admin/promotions/${id}`, data),
    deletePromotion: (id) => this.request('DELETE', `/admin/promotions/${id}`)
  };

  // ============================================================
  // NOTIFICATION ENDPOINTS
  // ============================================================

  notifications = {
    getAll: () => this.request('GET', '/notifications'),
    markAsRead: (id) => this.request('POST', '/notifications/mark-as-read', { id }),
    delete: (id) => this.request('DELETE', `/notifications/${id}`)
  };

  // ============================================================
  // REPORT ENDPOINTS
  // ============================================================

  reports = {
    getAll: () => this.request('GET', '/reports'),
    generate: (config) => this.request('POST', '/reports/generate', config),
    getOne: (id) => this.request('GET', `/reports/${id}`),
    export: (id, format = 'pdf') => this.request('POST', `/reports/${id}/export`, { format })
  };

  // ============================================================
  // VIP ENDPOINTS
  // ============================================================

  vip = {
    getStatus: () => this.request('GET', '/vip/status'),
    claimBenefits: () => this.request('POST', '/vip/claim-benefits', {}),
    getBenefits: () => this.request('GET', '/vip/benefits')
  };
}

// Export singleton instance
export const apiService = new APIService(API_BASE_URL);

// Export class for testing/custom instances
export default APIService;
