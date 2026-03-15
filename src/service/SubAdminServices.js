import { apiService } from './api';

export const SubAdminServices = {
  // Internal helper for role-specific activity aggregation
  _getRoleActivityAnalytics: async (depositFetcher, withdrawalFetcher, userId, params = {}) => {
    if (!userId) throw new Error('User ID is required');

    const query = { ...params, userId };

    const [depositResponse, withdrawalResponse] = await Promise.all([
      depositFetcher(query),
      withdrawalFetcher(query),
    ]);

    const depositTransactions =
      depositResponse?.transactions ||
      depositResponse?.data?.transactions ||
      depositResponse?.data ||
      [];

    const withdrawalTransactions =
      withdrawalResponse?.transactions ||
      withdrawalResponse?.data?.transactions ||
      withdrawalResponse?.data ||
      [];

    const transactions = [...depositTransactions, ...withdrawalTransactions].sort((a, b) => {
      const aTime = new Date(a?.updatetime || a?.datetime || a?.createdAt || a?.timestamp || 0).getTime();
      const bTime = new Date(b?.updatetime || b?.datetime || b?.createdAt || b?.timestamp || 0).getTime();
      return bTime - aTime;
    });

    return {
      success: true,
      transactions,
      total: transactions.length,
    };
  },

  // User List
  GetUserList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_userList', params);
    console.log('response users:', response);
    return response;
  },

  // Agent Management
  GetAgentList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_agent_List', params);
    console.log('response agents:', response);
    return response;
  },

  GetAgentUserList: async (params = {}) => {
    const response = await apiService.get('/subadmin/sub_agent_deposit_transactions_user', params);
    console.log('response agent users:', response);
    return response;
  },

  GetAgentPendingDepositList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_agent_pending_deposit_list', params);
    return response;
  },

  GetAgentPendingWidthrawalList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_agent_pending_widthrow_list', params);
    return response;
  },

  // SubAgent Management
  GetSubAgentList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_sub_agent_List', params);
    console.log('response subagents:', response);
    return response;
  },

  GetSubAgentUserList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_sub_agent_user_List', params);
    console.log('response subagent users:', response);
    return response;
  },

  GetSubAgentPendingDepositList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_sub_agent_pending_deposit_List', params);
    return response;
  },

  GetSubAgentPendingWidthrawalList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_sub_agent_pending_widthrow_List', params);
    return response;
  },

  // Affiliate Management
  GetAffiliateList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliate_List', params);
    console.log('response affiliates:', response);
    return response;
  },

  GetAffiliateUserList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliate_user_List', params);
    console.log('response affiliate users:', response);
    return response;
  },

  GetAffiliatePendingDepositList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliate_pending_deposit_List', params);
    return response;
  },

  GetAffiliatePendingWidthrawalList: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliate_pending_widthrow_List', params);
    return response;
  },

  // User activity + analytics sources by role
  getAgentUserActivityAnalytics: async (userId, params = {}) => {
    return SubAdminServices._getRoleActivityAnalytics(
      SubAdminServices.GetAgentPendingDepositList,
      SubAdminServices.GetAgentPendingWidthrawalList,
      userId,
      params,
    );
  },

  getSubAgentUserActivityAnalytics: async (userId, params = {}) => {
    return SubAdminServices._getRoleActivityAnalytics(
      SubAdminServices.GetSubAgentPendingDepositList,
      SubAdminServices.GetSubAgentPendingWidthrawalList,
      userId,
      params,
    );
  },

  getAffiliateUserActivityAnalytics: async (userId, params = {}) => {
    return SubAdminServices._getRoleActivityAnalytics(
      SubAdminServices.GetAffiliatePendingDepositList,
      SubAdminServices.GetAffiliatePendingWidthrawalList,
      userId,
      params,
    );
  },

  getAdminUserActivityAnalytics: async (userId, params = {}) => {
    if (!userId) throw new Error('User ID is required');
    const response = await apiService.get('/subadmin/agent_transactions_report', { ...params, userId });
    const transactions =
      response?.transactions ||
      response?.data?.transactions ||
      response?.data ||
      [];

    return {
      success: true,
      transactions,
      total: transactions.length,
    };
  },

  // User Operations
  getUserById: async (userId) => {
    const response = await apiService.get(`/subadmin/get_users_by_Id/${userId}`);
    return response.data;
  },

  getAgentUserById: async (userId) => {
    const response = await apiService.get(`/subadmin/get_agent_users_by_Id/${userId}`);
    return response.data;
  },

  updateUserProfileById: async (userId, data) => {
    const response = await apiService.put(`/subadmin/get_users_by_Id_update/${userId}`, data);
    return response.data;
  },

  verifyEmailForUser: async (userId) => {
    const response = await apiService.post(`/subadmin/get_users_verify-email/${userId}`);
    return response.data;
  },

  verifyPhoneForUser: async (userId) => {
    const response = await apiService.post(`/subadmin/get_users_verify-phone/${userId}`);
    return response.data;
  },

  changeUserPassword: async (userId, password) => {
    const response = await apiService.put(`/subadmin/get_users_by_Id_Password_update/${userId}`, { password });
    return response.data;
  },

  getUserTransactionsById: async (userId, payload) => {
    if (!userId) throw new Error("UserId is required");
    const response = await apiService.put(`/subadmin/get_users_transfar_by_Id/${userId}`, payload);
    return response.data;
  },

  updateDepositWidthrawalStatus: async (transactionID, userId, actionType, reason = '') => {
    const action = actionType === 1 ? 'accept' : 'reject';
    const response = await apiService.post('/subadmin/update-deposit-Widthrowal', {
      transactionID,
      userId,
      action,
      reason: action === 'reject' ? reason : undefined,
    });
    return response;
  },

  // Backward-compatible aliases for existing view calls with legacy naming
  updateDepositwidthrowalStatus: async (transactionID, userId, actionType, reason = '') => {
    return SubAdminServices.updateDepositWidthrawalStatus(transactionID, userId, actionType, reason);
  },

  GetSubAgentPendingWidthrawalListList: async (params = {}) => {
    return SubAdminServices.GetSubAgentPendingWidthrawalList(params);
  },

  // Balance Transfer APIs for SubAdmin
  transferToAgentUser: async (data) => {
    const response = await apiService.post('/subadmin/transfer_to_agent_user', data);
    console.log('Agent transfer:', response);
    return response;
  },

  transferToSubAgentUser: async (data) => {
    const response = await apiService.post('/subadmin/transfer_to_subagent_user', data);
    console.log('SubAgent transfer:', response);
    return response;
  },

  transferToAffiliateUser: async (data) => {
    const response = await apiService.post('/subadmin/transfer_to_affiliate_user', data);
    console.log('Affiliate transfer:', response);
    return response;
  },

  getSubAgentBalanceTransfers: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_subagent_balance_transfers', params);
    return response;
  },

  getAffiliateBalanceTransfers: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliate_balance_transfers', params);
    return response;
  },

  // Banner Management
  GetBanners: async () => apiService.get('/subadmin/banners'),
  GetBannerById: async (id) => apiService.get(`/subadmin/banners/${id}`),
  CreateBanner: async (data) => apiService.post('/subadmin/banners', data),
  UpdateBanner: async (id, data) => apiService.put(`/subadmin/banners/${id}`, data),
  DeleteBanner: async (id) => apiService.delete(`/subadmin/banners/${id}`),
  ToggleBanner: async (id) => apiService.put(`/subadmin/banners/${id}/toggle`, { isActive: true }),
  GetPromotionsForBanner: async () => apiService.get('/subadmin/promotions-for-banner')
};

export default SubAdminServices;

