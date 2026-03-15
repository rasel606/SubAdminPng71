import { apiService } from './api' // Assuming a base api service exists like in Admin-Panel

/**
 * NOTE: This assumes you have a shared `api.js` service that handles
 * base URL, headers, and token management, similar to other frontends.
 */

export const subAdminApiService = {
  /**
   * Fetches the list of agents affiliated with the current Sub-Admin.
   */
  getAffiliatedAgents: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliated_agents', params)
    return response
  },

  /**
   * Transfers balance from the Sub-Admin to one of their agents.
   * @param {object} data - { agentId, amount, notes }
   */
  transferBalanceToAgent: async (data) => {
    const response = await apiService.post('/subadmin/transfer_balance_to_agent', data)
    return response
  },

  /**
   * Gets the history of balance transfers made to agents.
   */
  getAgentBalanceTransfers: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_agent_balance_transfers', params)
    return response
  },

  /**
   * Fetches the list of sub-agents affiliated with the current Sub-Admin.
   */
  getAffiliatedSubAgents: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_affiliated_subagents', params)
    return response
  },

  /**
   * Transfers balance from the Sub-Admin to one of their sub-agents.
   * @param {object} data - { subAgentId, amount, notes }
   */
  transferBalanceToSubAgent: async (data) => {
    const response = await apiService.post('/subadmin/transfer_balance_to_subagent', data)
    return response
  },

  /**
   * Gets the history of balance transfers made to sub-agents.
   */
  getSubAgentBalanceTransfers: async (params = {}) => {
    const response = await apiService.get('/subadmin/get_subagent_balance_transfers', params)
    return response
  },
}
