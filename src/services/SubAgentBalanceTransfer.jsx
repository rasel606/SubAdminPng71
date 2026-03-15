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

const SubAgentBalanceTransfer = () => {
  const [subAgents, setSubAgents] = useState([])
  const [selectedSubAgent, setSelectedSubAgent] = useState('')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [history, setHistory] = useState([])

  const fetchAffiliatedSubAgents = useCallback(async () => {
    try {
      const response = await subAdminApiService.getAffiliatedSubAgents()
      setSubAgents(response.data.data || [])
    } catch (err) {
      setError('Failed to fetch affiliated sub-agents.')
    }
  }, [])

  const fetchTransferHistory = useCallback(async () => {
    try {
      const response = await subAdminApiService.getSubAgentBalanceTransfers({ limit: 10 })
      setHistory(response.data.data || [])
    } catch (err) {
      console.error('Failed to fetch transfer history', err)
    }
  }, [])

  useEffect(() => {
    fetchAffiliatedSubAgents()
    fetchTransferHistory()
  }, [fetchAffiliatedSubAgents, fetchTransferHistory])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedSubAgent || !amount || amount <= 0) {
      setError('Please select a sub-agent and enter a valid amount.')
      return
    }
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      await subAdminApiService.transferBalanceToSubAgent({
        subAgentId: selectedSubAgent,
        amount: parseFloat(amount),
        notes,
      })
      setSuccess(`Successfully transferred ${amount} to sub-agent.`)
      setAmount('')
      setNotes('')
      setSelectedSubAgent('')
      fetchTransferHistory()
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
            <strong>Transfer Balance to Sub-Agent</strong>
          </CCardHeader>
          <CCardBody>
            {error && <CAlert color="danger">{error}</CAlert>}
            {success && <CAlert color="success">{success}</CAlert>}
            <CForm onSubmit={handleSubmit}>
              <div className="mb-3">
                <CFormLabel htmlFor="subAgentSelect">Select Sub-Agent</CFormLabel>
                <CFormSelect
                  id="subAgentSelect"
                  value={selectedSubAgent}
                  onChange={(e) => setSelectedSubAgent(e.target.value)}
                  required
                >
                  <option value="">Choose...</option>
                  {subAgents.map((subAgent) => (
                    <option key={subAgent._id} value={subAgent._id}>
                      {subAgent.name} ({subAgent.userId}) - Balance: {subAgent.wallet?.balance || subAgent.balance || 0}
                    </option>
                  ))}
                </CFormSelect>
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="amount">Amount</CFormLabel>
                <CFormInput
                  type="number"
                  id="amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  required
                  min="1"
                />
              </div>
              <div className="mb-3">
                <CFormLabel htmlFor="notes">Notes (Optional)</CFormLabel>
                <CFormInput
                  type="text"
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Weekly commission payout"
                />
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
            <strong>Recent Transfers to Sub-Agents</strong>
          </CCardHeader>
          <CCardBody>
            <CTable hover>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>To Sub-Agent</CTableHeaderCell>
                  <CTableHeaderCell>Amount</CTableHeaderCell>
                  <CTableHeaderCell>Date</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {history.map((tx) => (
                  <CTableRow key={tx._id}>
                    <CTableDataCell>{tx.recipientId?.name || tx.recipientId?.userId || 'N/A'}</CTableDataCell>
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

export default SubAgentBalanceTransfer

