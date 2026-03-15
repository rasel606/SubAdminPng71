import React, { useMemo, useState, useEffect } from "react";
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAlert,
  CBadge,
  CButton,
  CFormInput,
  CFormLabel,
  CNav,
  CNavItem,
  CNavLink,
  CRow,
  CCol,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CSpinner,
} from "@coreui/react";

import { useToast } from "../../../context/ToastContext";
import { apiService } from "../../../service/api";
import ConfirmationModal from "../../Modal/ConfirmationModal";

const getTransactionsFromResponse = (response) => {
  if (!response) return [];

  if (Array.isArray(response)) return response;
  if (Array.isArray(response.transactions)) return response.transactions;
  if (Array.isArray(response?.data?.transactions)) return response.data.transactions;
  if (Array.isArray(response?.data)) return response.data;

  return [];
};

const getAmount = (transaction) =>
  Number(transaction?.base_amount ?? transaction?.amount ?? transaction?.tx_amount ?? 0);

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString();
};

const statusBadge = (status) => {
  const numericStatus = Number(status);
  if (numericStatus === 1) return { color: "success", label: "Approved" };
  if (numericStatus === 2) return { color: "danger", label: "Rejected" };
  return { color: "warning", label: "Pending" };
};

const typeBadge = (type) => {
  const numericType = Number(type);
  if (numericType === 1) return { color: "danger", label: "Withdrawal" };
  return { color: "success", label: "Deposit" };
};

const UserDetailsModal = ({ show, onHide, userId, onUserUpdated, apiCalls = {} }) => {
  const [loading, setLoading] = useState(false);
  const [activityLoading, setActivityLoading] = useState(false);
  const [activityError, setActivityError] = useState("");
  const [saving, setSaving] = useState(false);
  const [showSaveConfirmation, setShowSaveConfirmation] = useState(false);
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [verifyingPhone, setVerifyingPhone] = useState(false);
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState("profile");
  const [transactions, setTransactions] = useState([]);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    birthday: "",
    country: "",
    isVerified: { email: false, phone: false },
  });
  const activitySourceLabel = apiCalls.activitySourceLabel || "Fallback";

  useEffect(() => {
    if (show && userId) {
      fetchUserDetails();
      fetchUserActivityAndAnalytics();
    }
  }, [show, userId]);

  useEffect(() => {
    if (!show) {
      setActiveTab("profile");
    }
  }, [show]);

  const fetchUserDetails = async () => {
    setLoading(true);
    try {
      const response = await apiCalls.getUserById(userId);
      const user = response?.user || {};
      setUserData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone?.[0]?.number || "",
        birthday: user.birthday ? String(user.birthday).split("T")[0] : "",
        country: user.country || "",
        isVerified: user.isVerified || { email: false, phone: false },
      });
    } catch (err) {
      addToast("Failed to load user details.", "danger");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserActivityAndAnalytics = async () => {
    setActivityLoading(true);
    setActivityError("");

    try {
      const response = apiCalls.getUserActivityAnalytics
        ? await apiCalls.getUserActivityAnalytics(userId, { page: 1, limit: 50 })
        : await apiService.get("/subadmin/agent_transactions_report", { userId, page: 1, limit: 50 });

      const extractedTransactions = getTransactionsFromResponse(response);
      setTransactions(extractedTransactions);
    } catch (error) {
      console.error(error);
      setTransactions([]);
      setActivityError("Unable to load activity and analytics data from backend.");
    } finally {
      setActivityLoading(false);
    }
  };

  const analytics = useMemo(() => {
    const totalTransactions = transactions.length;

    const summary = transactions.reduce(
      (acc, tx) => {
        const amount = getAmount(tx);
        const txType = Number(tx?.type);
        const txStatus = Number(tx?.status);

        if (txType === 0) {
          acc.depositCount += 1;
          acc.depositAmount += amount;
        } else if (txType === 1) {
          acc.withdrawalCount += 1;
          acc.withdrawalAmount += amount;
        }

        if (txStatus === 0) acc.pendingCount += 1;
        if (txStatus === 1) acc.approvedCount += 1;
        if (txStatus === 2) acc.rejectedCount += 1;

        return acc;
      },
      {
        depositCount: 0,
        withdrawalCount: 0,
        depositAmount: 0,
        withdrawalAmount: 0,
        pendingCount: 0,
        approvedCount: 0,
        rejectedCount: 0,
      },
    );

    return {
      ...summary,
      totalTransactions,
      netFlow: summary.depositAmount - summary.withdrawalAmount,
    };
  }, [transactions]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiCalls.updateUserProfileById(userId, userData);
      addToast("User profile updated successfully!");
      onUserUpdated && onUserUpdated();
      setShowSaveConfirmation(false);
      onHide();
    } catch (err) {
      console.error(err);
      addToast("Failed to update user profile.", "danger");
    } finally {
      setSaving(false);
    }
  };

  const handleVerifyEmail = async () => {
    setVerifyingEmail(true);
    try {
      await apiCalls.verifyEmailForUser(userId);
      setUserData({ ...userData, isVerified: { ...userData.isVerified, email: true } });
      addToast("Email verified successfully!", "success");
      onUserUpdated && onUserUpdated();
    } catch (err) {
      console.error(err);
      addToast("Failed to verify email.", "danger");
    } finally {
      setVerifyingEmail(false);
    }
  };

  const handleVerifyPhone = async () => {
    setVerifyingPhone(true);
    try {
      await apiCalls.verifyPhoneForUser(userId);
      setUserData({ ...userData, isVerified: { ...userData.isVerified, phone: true } });
      addToast("Phone verified successfully!", "success");
      onUserUpdated && onUserUpdated();
    } catch (err) {
      console.error(err);
      addToast("Failed to verify phone.", "danger");
    } finally {
      setVerifyingPhone(false);
    }
  };

  const handleChange = (key, value) => {
    setUserData({ ...userData, [key]: value });
  };

  return (
    <>
      <CModal visible={show} onClose={onHide} size="lg">
        <CModalHeader closeButton>
          <CModalTitle>User Details</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CNav variant="tabs" className="mb-3">
            <CNavItem>
              <CNavLink active={activeTab === "profile"} onClick={() => setActiveTab("profile")}>Profile</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink active={activeTab === "activity"} onClick={() => setActiveTab("activity")}>Activity</CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")}>Analytics</CNavLink>
            </CNavItem>
          </CNav>

          {(activeTab === "activity" || activeTab === "analytics") && (
            <div className="d-flex align-items-center mb-3">
              <small className="text-medium-emphasis me-2">Activity source:</small>
              <CBadge color="dark">{activitySourceLabel}</CBadge>
            </div>
          )}

          {loading ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
              <p>Loading user details...</p>
            </div>
          ) : activeTab === "profile" ? (
            <CRow className="g-3">
              <CCol xs={12} md={6}>
                <CFormLabel>Name</CFormLabel>
                <CFormInput
                  value={userData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
              </CCol>
              <CCol xs={12} md={6}>
                <CFormLabel>Email</CFormLabel>
                <div className="d-flex gap-2 align-items-center">
                  <CFormInput
                    type="email"
                    value={userData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                  <CButton
                    color={userData.isVerified.email ? "success" : "warning"}
                    size="sm"
                    onClick={handleVerifyEmail}
                    disabled={userData.isVerified.email || verifyingEmail}
                  >
                    {userData.isVerified.email
                      ? "Verified"
                      : verifyingEmail
                      ? "Verifying..."
                      : "Verify Email"}
                  </CButton>
                </div>
              </CCol>
              <CCol xs={12} md={6}>
                <CFormLabel>Phone</CFormLabel>
                <div className="d-flex gap-2 align-items-center">
                  <CFormInput
                    value={userData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                  <CButton
                    color={userData.isVerified.phone ? "success" : "warning"}
                    size="sm"
                    onClick={handleVerifyPhone}
                    disabled={userData.isVerified.phone || verifyingPhone}
                  >
                    {userData.isVerified.phone
                      ? "Verified"
                      : verifyingPhone
                      ? "Verifying..."
                      : "Verify Phone"}
                  </CButton>
                </div>
              </CCol>
              <CCol xs={12} md={6}>
                <CFormLabel>Birthday</CFormLabel>
                <CFormInput
                  type="date"
                  value={userData.birthday}
                  onChange={(e) => handleChange("birthday", e.target.value)}
                />
              </CCol>
              <CCol xs={12} md={6}>
                <CFormLabel>Country</CFormLabel>
                <CFormInput
                  value={userData.country}
                  onChange={(e) => handleChange("country", e.target.value)}
                />
              </CCol>
            </CRow>
          ) : activeTab === "activity" ? (
            <>
              {activityLoading ? (
                <div className="text-center py-4">
                  <CSpinner color="info" />
                  <p className="mb-0 mt-2">Loading recent activity...</p>
                </div>
              ) : activityError ? (
                <CAlert color="warning" className="d-flex justify-content-between align-items-center">
                  <span>{activityError}</span>
                  <CButton color="warning" variant="outline" size="sm" onClick={fetchUserActivityAndAnalytics}>
                    Retry
                  </CButton>
                </CAlert>
              ) : transactions.length === 0 ? (
                <CAlert color="light" className="mb-0">No user activity found.</CAlert>
              ) : (
                <CTable hover responsive>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Transaction</CTableHeaderCell>
                      <CTableHeaderCell>Type</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableHeaderCell>Date</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {transactions.slice(0, 10).map((transaction, index) => {
                      const txStatus = statusBadge(transaction?.status);
                      const txType = typeBadge(transaction?.type);
                      const dateValue =
                        transaction?.updatetime ||
                        transaction?.datetime ||
                        transaction?.createdAt ||
                        transaction?.timestamp;

                      return (
                        <CTableRow key={transaction?.transactionID || transaction?._id || `${transaction?.userId}-${index}`}>
                          <CTableDataCell>{transaction?.transactionID || transaction?._id || "-"}</CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={txType.color}>{txType.label}</CBadge>
                          </CTableDataCell>
                          <CTableDataCell>
                            <CBadge color={txStatus.color}>{txStatus.label}</CBadge>
                          </CTableDataCell>
                          <CTableDataCell>{getAmount(transaction).toFixed(2)}</CTableDataCell>
                          <CTableDataCell>{formatDate(dateValue)}</CTableDataCell>
                        </CTableRow>
                      );
                    })}
                  </CTableBody>
                </CTable>
              )}
            </>
          ) : (
            <>
              {activityLoading ? (
                <div className="text-center py-4">
                  <CSpinner color="info" />
                  <p className="mb-0 mt-2">Loading analytics...</p>
                </div>
              ) : activityError ? (
                <CAlert color="warning" className="d-flex justify-content-between align-items-center">
                  <span>{activityError}</span>
                  <CButton color="warning" variant="outline" size="sm" onClick={fetchUserActivityAndAnalytics}>
                    Retry
                  </CButton>
                </CAlert>
              ) : (
                <CRow className="g-3">
                  <CCol xs={12} md={4}>
                    <CAlert color="light" className="mb-0">
                      <div className="fw-semibold">Total Transactions</div>
                      <div className="fs-5">{analytics.totalTransactions}</div>
                    </CAlert>
                  </CCol>
                  <CCol xs={12} md={4}>
                    <CAlert color="success" className="mb-0">
                      <div className="fw-semibold">Deposit Volume</div>
                      <div className="fs-5">{analytics.depositAmount.toFixed(2)}</div>
                      <small>{analytics.depositCount} records</small>
                    </CAlert>
                  </CCol>
                  <CCol xs={12} md={4}>
                    <CAlert color="danger" className="mb-0">
                      <div className="fw-semibold">Withdrawal Volume</div>
                      <div className="fs-5">{analytics.withdrawalAmount.toFixed(2)}</div>
                      <small>{analytics.withdrawalCount} records</small>
                    </CAlert>
                  </CCol>
                  <CCol xs={12} md={4}>
                    <CAlert color="warning" className="mb-0">
                      <div className="fw-semibold">Pending</div>
                      <div className="fs-5">{analytics.pendingCount}</div>
                    </CAlert>
                  </CCol>
                  <CCol xs={12} md={4}>
                    <CAlert color="info" className="mb-0">
                      <div className="fw-semibold">Approved</div>
                      <div className="fs-5">{analytics.approvedCount}</div>
                    </CAlert>
                  </CCol>
                  <CCol xs={12} md={4}>
                    <CAlert color="secondary" className="mb-0">
                      <div className="fw-semibold">Rejected</div>
                      <div className="fs-5">{analytics.rejectedCount}</div>
                    </CAlert>
                  </CCol>
                  <CCol xs={12}>
                    <CAlert color={analytics.netFlow >= 0 ? "success" : "danger"} className="mb-0">
                      <div className="fw-semibold">Net Flow (Deposits - Withdrawals)</div>
                      <div className="fs-5">{analytics.netFlow.toFixed(2)}</div>
                    </CAlert>
                  </CCol>
                </CRow>
              )}
            </>
          )}
        </CModalBody>
        <CModalFooter>
          {activeTab === "profile" && (
            <CButton color="success" onClick={() => setShowSaveConfirmation(true)} disabled={saving || loading}>
              {saving ? <CSpinner size="sm" /> : "Save Changes"}
            </CButton>
          )}
          <CButton color="secondary" onClick={onHide}>Close</CButton>
        </CModalFooter>
      </CModal>

      <ConfirmationModal
        visible={showSaveConfirmation}
        onClose={() => setShowSaveConfirmation(false)}
        onConfirm={handleSave}
        title="Confirm Profile Update"
        message="Save all edited user profile fields now?"
        variant="warning"
        confirmText="Save Profile"
        eventLabel={userData.email || userId || "User Profile"}
        loading={saving}
      />
    </>
  );
};

export default UserDetailsModal;
