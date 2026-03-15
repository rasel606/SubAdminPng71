import React, { useMemo, useState } from "react";
import { CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle, CRow, CCol, CButton } from "@coreui/react";
import ConfirmationModal from "./ConfirmationModal";

const DetailModal = ({ show, onHide, data, onStatusUpdate }) => {
  const [confirmState, setConfirmState] = useState({
    visible: false,
    nextStatus: null,
    title: "",
    message: "",
    variant: "info",
    confirmText: "Confirm",
  });

  if (!data) return null;

  const isPending = String(data.status) === "0" || data.status === "pending";
  const eventLabel = useMemo(() => data?.transactionID || data?.id || data?.userId || "Unknown", [data]);

  const openStatusConfirmation = (nextStatus) => {
    const isApprove = Number(nextStatus) === 1;
    setConfirmState({
      visible: true,
      nextStatus,
      title: isApprove ? "Approve Transaction?" : "Reject Transaction?",
      message: isApprove
        ? "This will approve the pending request and process it immediately."
        : "This will reject the pending request. Please confirm before continuing.",
      variant: isApprove ? "success" : "danger",
      confirmText: isApprove ? "Approve Now" : "Reject Now",
    });
  };

  const closeConfirmation = () => {
    setConfirmState((prev) => ({ ...prev, visible: false, nextStatus: null }));
  };

  const confirmStatusUpdate = () => {
    if (!confirmState.nextStatus) return;
    onStatusUpdate(data.transactionID, data.userId, confirmState.nextStatus);
    closeConfirmation();
  };

  return (
    <CModal visible={show} onClose={onHide}>
      <CModalHeader closeButton>
        <CModalTitle>Deposit Details</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CRow className="g-3">
          {Object.keys(data).map((key, idx) => (
            <CCol key={idx} md={6}>
              <p className="mb-1 text-muted">{key}</p>
              <p className="fw-bold">{String(data[key])}</p>
            </CCol>
          ))}
        </CRow>
      </CModalBody>
      <CModalFooter>
        {isPending && (
          <>
            <CButton color="success" onClick={() => openStatusConfirmation(1)}>
              Approve
            </CButton>
            <CButton color="danger" onClick={() => openStatusConfirmation(2)}>
              Reject
            </CButton>
          </>
        )}
        <CButton color="secondary" onClick={onHide}>
          Close
        </CButton>
      </CModalFooter>

      <ConfirmationModal
        visible={confirmState.visible}
        onClose={closeConfirmation}
        onConfirm={confirmStatusUpdate}
        title={confirmState.title}
        message={confirmState.message}
        variant={confirmState.variant}
        confirmText={confirmState.confirmText}
        eventLabel={eventLabel}
      />
    </CModal>
  );
};

export default DetailModal;
