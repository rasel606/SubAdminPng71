import React from "react";
import { CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle, CRow, CCol, CButton } from "@coreui/react";

const REASON_KEYS = new Set([
  "rejectionReason",
  "reason",
  "rejectReason",
  "rejectedReason",
]);

const getRejectionReason = (record) => {
  if (!record) return "";

  const reason =
    record.rejectionReason ||
    record.reason ||
    record.rejectReason ||
    record.rejectedReason ||
    record?.meta?.reason ||
    record?.metadata?.reason ||
    "";

  return typeof reason === "string" ? reason.trim() : "";
};

const DetailModal = ({ show, onHide, data, onStatusUpdate }) => {
  if (!data) return null;
console.log( "🚀 ~ file: DetailModal.js ~ line 11 ~ DetailModal ~ data",data.userId);
  const isPending = String(data.status) === "0" || data.status === "pending";
  const rejectionReason = getRejectionReason(data);
  const detailEntries = Object.entries(data).filter(([key]) => !REASON_KEYS.has(key));

  return (
    <CModal visible={show} onClose={onHide}>
      <CModalHeader closeButton>
        <CModalTitle>Deposit Details</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CRow className="g-3">
          {rejectionReason && (
            <CCol md={12}>
              <p className="mb-1 text-muted">Stored rejection reason</p>
              <p className="fw-bold text-danger mb-0">{rejectionReason}</p>
            </CCol>
          )}
          {detailEntries.map(([key, value], idx) => (
            <CCol key={idx} md={6}>
              <p className="mb-1 text-muted">{key}</p>
              <p className="fw-bold">{String(value)}</p>
            </CCol>
          ))}
        </CRow>
      </CModalBody>
      <CModalFooter>
        {isPending && (
          <>
            <CButton color="success" onClick={() => onStatusUpdate(data.transactionID, data.userId, 1)}>
              Approve
            </CButton>
            <CButton color="danger" onClick={() => onStatusUpdate(data.transactionID, data.userId, 2)}>
              Reject
            </CButton>
          </>
        )}
        <CButton color="secondary" onClick={onHide}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  );
};

export default DetailModal;
