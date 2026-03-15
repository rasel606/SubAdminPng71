import React, { useState, useEffect } from 'react'
import { CCard, CCardBody, CCardHeader, CCol, CRow, CButton, CSpinner, CAlert } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilPeople, cilFilter, cilFilterX, cilUser } from '@coreui/icons'

import FilterBar from '../base/filtersView/FilterBar'
import DataTable from '../base/DataTable/DataTable'

import UserDetailsModal from '../base/Modal/UserDetailsModal'
import ChangePasswordModal from '../base/Modal/ChangePasswordModal'
import ChangeEmailModal from '../base/Modal/ChangeEmailModal'
import TransferModal from '../base/Modal/TransferModal'
import UserTransModal from '../Modal/UserTransModal'
import { agentListTableConfig } from '../base/tableConfig/agentListTableConfig'

import { SubAdminServices } from '../../service/SubAdminServices'
import { useToast } from '../../context/ToastContext'

const SubAdminAgentList = () => {
  const [filters, setFilters] = useState({ agentId: '', email: '', phone: '' })
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filtersCollapsed, setFiltersCollapsed] = useState(true)
  const { addToast } = useToast()
  
  const [selectedRow, setSelectedRow] = useState(null)
  const [showUserModal, setShowUserModal] = useState(false)
  const [showTransModal, setShowTransModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)

  const fetchAgents = async () => {
    setLoading(true)
    try {
      const response = await SubAdminServices.GetAgentList(filters)
      console.log('response agents', response)
      setAgents(response.data || [])
    } catch (err) {
      setError('Failed to load agents.')
      addToast('Failed to load agents', 'danger')
    } finally {
      setLoading(false)
    }
  }

  const apiCalls = {
    getUserById: SubAdminServices.getAgentUserById,
    updateUserProfileById: SubAdminServices.updateUserProfileById,
    verifyEmailForUser: SubAdminServices.verifyEmailForUser,
    verifyPhoneForUser: SubAdminServices.verifyPhoneForUser,
    getUserActivityAnalytics: SubAdminServices.getAgentUserActivityAnalytics,
    activitySourceLabel: 'Agent',
  }

  const handleStatusUpdate = async (agentId, status) => {
    console.log('Updating agent:', { agentId, status })
    try {
      await new Promise((res) => setTimeout(res, 500))
      fetchAgents()
      addToast('Agent status updated successfully', 'success')
    } catch (err) {
      addToast('Failed to update agent status', 'danger')
    }
  }

  useEffect(() => {
    fetchAgents()
  }, [])

  return (
    <>
      {/* Top Info Card */}
      <CRow className="mb-4">
        <CCol xs={12} sm={6} xl={3}>
          <CCard className="bg-info text-white mb-3">
            <CCardBody className="d-flex justify-content-between align-items-start pb-0">
              <div>
                <div className="text-value-lg">{agents.length}</div>
                <div>Total Agents</div>
              </div>
              <CIcon width={24} icon={cilPeople} />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Filters */}
      <CCard className="mb-4">
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Sub Admin - Agent Management</h5>
          <CButton
            color="link"
            className="p-0"
            onClick={() => setFiltersCollapsed(!filtersCollapsed)}
          >
            <CIcon icon={filtersCollapsed ? cilFilter : cilFilterX} />
          </CButton>
        </CCardHeader>
        <CCardBody className={filtersCollapsed ? 'd-none' : ''}>
          <FilterBar
            config={[
              { key: 'agentId', label: 'Agent ID', type: 'text' },
              { key: 'email', label: 'Email', type: 'text' },
              { key: 'phone', label: 'Phone', type: 'text' },
            ]}
            filters={filters}
            setFilters={setFilters}
            onSearch={fetchAgents}
            onReset={() => {
              setFilters({ agentId: '', email: '', phone: '' })
              fetchAgents()
            }}
            loading={loading}
          />
        </CCardBody>
      </CCard>

      {/* Data Table */}
      <CCard>
        <CCardBody className="p-0">
          {error && <CAlert color="danger">{error}</CAlert>}
          {loading ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
              <p>Loading agents...</p>
            </div>
          ) : agents.length === 0 ? (
            <div className="text-center py-5">
              <CIcon icon={cilUser} width={48} className="text-muted mb-3" />
              <h5>No agents found</h5>
            </div>
          ) : (
            <DataTable
              data={agents}
              config={agentListTableConfig({
                onView: (row) => {
                  setSelectedRow(row)
                  setShowUserModal(true)
                },
                onTransactions: (row) => {
                  setSelectedRow(row)
                  setShowTransModal(true)
                },
                onChangePassword: (row) => {
                  setSelectedRow(row)
                  setShowPasswordModal(true)
                },
                onChangeEmail: (row) => {
                  setSelectedRow(row)
                  setShowEmailModal(true)
                },
                onChangeTransfer: (row) => {
                  setSelectedRow(row)
                  setShowTransferModal(true)
                },
              })}
            />
          )}
        </CCardBody>
      </CCard>

      {/* Modals */}
      {selectedRow && (
        <>
          <UserDetailsModal
            show={showUserModal}
            userId={selectedRow.userId}
            onHide={() => setShowUserModal(false)}
            onUserUpdated={fetchAgents}
            apiCalls={apiCalls}
          />

          <UserTransModal
            show={showTransModal}
            userId={selectedRow.userId}
            onHide={() => setShowTransModal(false)}
            onUserUpdated={fetchAgents}
          />

          <ChangePasswordModal
            show={showPasswordModal}
            userId={selectedRow.userId}
            onHide={() => setShowPasswordModal(false)}
            onPasswordChanged={fetchAgents}
            fetchUsers={fetchAgents}
            apiCalls={apiCalls}
          />

          <ChangeEmailModal
            show={showEmailModal}
            userId={selectedRow.userId}
            onHide={() => setShowEmailModal(false)}
            onEmailChanged={fetchAgents}
            onUserUpdated={fetchAgents}
            apiCalls={apiCalls}
          />

          <TransferModal
            show={showTransferModal}
            userId={selectedRow.userId}
            onHide={() => setShowTransferModal(false)}
            onTransferChanged={fetchAgents}
            onUserUpdated={fetchAgents}
            apiCalls={apiCalls}
          />
        </>
      )}
    </>
  )
}

export default SubAdminAgentList

