import React, { useState, useEffect, useCallback } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CForm,
  CFormLabel,
  CFormSelect,
  CFormInput,
  CButton,
  CSpinner,
  CAlert,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
} from '@coreui/react'
import { subAdminApiService } from 'src/services/subAdminApiService'

const AgentBalanceTransfer = () => {
  const [agents, setAgents] = useState([])
  const [selectedAgent, setSelectedAgent] = useState('')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [history, setHistory] = useState([])

  const fetchAffiliatedAgents = useCallback(async () => {
    try {
      const response = await subAdminApiService.getAffiliatedAgents()
      setAgents(response.data.data || [])
    } catch (err) {
      setError('Failed to fetch affiliated agents.')
    }
  }, [])

  const fetchTransferHistory = useCallback(async () => {
    try {
      const response = await subAdminApiService.getAgentBalanceTransfers({ limit: 10 })
      setHistory(response.data.data || [])
    } catch (err) {
      console.error('Failed to fetch transfer history', err)
    }
  }, [])

  useEffect(() => {
    fetchAffiliatedAgents()
    fetchTransferHistory()
  }, [fetchAffiliatedAgents, fetchTransferHistory])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedAgent || !amount || amount <= 0) {
      setError('Please select an agent and enter a valid amount.')
      return
    }
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      await subAdminApiService.transferBalanceToAgent({
        agentId: selectedAgent,
        amount: parseFloat(amount),
        notes,
      })
      setSuccess(`Successfully transferred ${amount} to agent.`)
      setAmount('')
      setNotes('')
      setSelectedAgent('')
      fetchTransferHistory() // Refresh history
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CRow>
      <CCol md={6}>
        <CCard>
          <CCardHeader>
            <strong>Transfer Balance to Agent</strong>
          </CCardHeader>
          <CCardBody>
            {error && <CAlert color="danger">{error}</CAlert>}
            {success && <CAlert color="success">{success}</CAlert>}
            <CForm onSubmit={handleSubmit}>
              <div className="mb-3">
                <CFormLabel htmlFor="agentSelect">Select Agent</CFormLabel>
                <CFormSelect id="agentSelect" value={selectedAgent} onChange={(e) => setSelectedAgent(e.target.value)} required>
                  <option value="">Choose...</option>
                  {agents.map((agent) => (
                    <option key={agent._id} value={agent._id}>
                      {agent.name} ({agent.userId})
                    </option>
                  ))}
                </CFormSelect>
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="amount">Amount</CFormLabel>
                <CFormInput type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required min="1" />
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="notes">Notes (Optional)</CFormLabel>
                <CFormInput type="text" id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g., Weekly commission payout" />
              </div>
              <CButton type="submit" color="primary" disabled={loading}>
                {loading ? <CSpinner size="sm" /> : 'Transfer'}
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
      <CCol md={6}>
        <CCard>
          <CCardHeader>
            <strong>Recent Transfers</strong>
          </CCardHeader>
          <CCardBody>
            <CTable hover>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>To Agent</CTableHeaderCell>
                  <CTableHeaderCell>Amount</CTableHeaderCell>
                  <CTableHeaderCell>Date</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {history.map((tx) => (
                  <CTableRow key={tx._id}>
                    <CTableDataCell>{tx.recipient?.name || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{tx.amount}</CTableDataCell>
                    <CTableDataCell>{new Date(tx.createdAt).toLocaleDateString()}</CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default AgentBalanceTransfer