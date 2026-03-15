

import React from "react";
import { CButton } from "@coreui/react";
import CIcon from "@coreui/icons-react";
import { cilSearch } from "@coreui/icons";
import StatusBadge from "../StatusBadge/StatusBadge";

const getRejectionReason = (row) => {
  if (!row) return "";

  const reason =
    row.rejectionReason ||
    row.reason ||
    row.rejectReason ||
    row.rejectedReason ||
    row?.meta?.reason ||
    row?.metadata?.reason ||
    "";

  return typeof reason === "string" ? reason.trim() : "";
};

const REASON_PREVIEW_LENGTH = 48;

const getReasonPreview = (reason) => {
  if (!reason) return "";

  return reason.length > REASON_PREVIEW_LENGTH
    ? `${reason.slice(0, REASON_PREVIEW_LENGTH)}…`
    : reason;
};

export const depositTableConfig = [
  { key: "index", label: "#", type: "index" },
  { key: "amount", label: "Amount", render: (val) => `$${val}` },
  { key: "base_amount", label: "Base Amount", render: (val) => `$${val}` },
  { key: "bonus_amount", label: "Bonus", render: (val) => `$${val || 0}` },
  { key: "gateway_name", label: "Gateway" },
  { key: "transactionID", label: "Transaction ID", className: "text-monospace" },
  {
    key: "status",
    label: "Status",
    render: (val, row, onStatusUpdate) => (
      <StatusBadge status={val} onUpdate={() => onStatusUpdate(row.transactionID, row.userId, 1)} />
    ),
  },
  {
    key: "rejectionReason",
    label: "Reason",
    render: (val, row) => {
      const reason = getRejectionReason(row);
      if (!reason) return <span className="text-muted">—</span>;

      const preview = getReasonPreview(reason);
      return <span title={reason}>{preview}</span>;
    },
  },
  { key: "userId", label: "User ID" },
  {
    key: "datetime",
    label: "Date",
    render: (val) => new Date(val).toLocaleString(),
  },
  {
    key: "actions",
    label: "Actions",
    render: (val, row, onShowModal) => (
      <CButton color="outline-primary" size="sm" onClick={() => onShowModal(row)}>
        <CIcon icon={cilSearch} />
      </CButton>
    ),
  },
];
