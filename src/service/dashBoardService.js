import { apiService } from './api'

const unwrapResponse = (response) => response?.data ?? response ?? {}

const normalizeList = (response) => {
  const payload = unwrapResponse(response)

  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.transactions)) {
    return payload.transactions
  }

  if (Array.isArray(payload?.docs)) {
    return payload.docs
  }

  return []
}

const safeRequest = async (request, fallback) => {
  try {
    return await request()
  } catch (error) {
    console.error('Dashboard request error:', error)
    return fallback
  }
}

export const dashBoardService = {
  dashboardStats: async () => {
    const response = await apiService.get('/subadmin/dashboard/stats')
    return unwrapResponse(response)
  },

  getPendingTransactions: async (type = 'deposit', params = {}) => {
    const endpoint = type === 'withdraw'
      ? '/subadmin/dashboard/transactions/pending-withdrawals'
      : '/subadmin/dashboard/transactions/pending-deposits'

    const response = await apiService.get(endpoint, params)
    return unwrapResponse(response)
  },

  getUserList: async (userType = 'all', params = {}) => {
    const endpoints = {
      all: '/subadmin/dashboard/users/list',
      agents: '/subadmin/dashboard/users/agents',
      subagents: '/subadmin/dashboard/users/subagents',
      affiliates: '/subadmin/get_affiliate_List',
    }

    const response = await apiService.get(endpoints[userType] || endpoints.all, params)
    return unwrapResponse(response)
  },

  getRecentActivity: async () => {
    const response = await apiService.get('/subadmin/dashboard/recent-activity')
    return unwrapResponse(response)
  },

  getPlatformHealth: async () => {
    const response = await apiService.get('/v1/health')
    return unwrapResponse(response)
  },

  getDashboardBundle: async () => {
    const [
      stats,
      recentActivity,
      pendingDeposits,
      pendingWithdrawals,
      users,
      agents,
      subagents,
      affiliates,
      platformHealth,
    ] = await Promise.all([
      safeRequest(() => dashBoardService.dashboardStats(), {}),
      safeRequest(() => dashBoardService.getRecentActivity(), {}),
      safeRequest(() => dashBoardService.getPendingTransactions('deposit', { limit: 6 }), { transactions: [] }),
      safeRequest(() => dashBoardService.getPendingTransactions('withdraw', { limit: 6 }), { transactions: [] }),
      safeRequest(() => dashBoardService.getUserList('all', { limit: 8 }), []),
      safeRequest(() => dashBoardService.getUserList('agents', { limit: 8 }), []),
      safeRequest(() => dashBoardService.getUserList('subagents', { limit: 8 }), []),
      safeRequest(() => dashBoardService.getUserList('affiliates', { limit: 8 }), []),
      safeRequest(() => dashBoardService.getPlatformHealth(), {}),
    ])

    return {
      stats,
      recentActivity,
      pendingDeposits: normalizeList(pendingDeposits),
      pendingWithdrawals: normalizeList(pendingWithdrawals),
      users: normalizeList(users),
      agents: normalizeList(agents),
      subagents: normalizeList(subagents),
      affiliates: normalizeList(affiliates),
      platformHealth,
    }
  },
}
