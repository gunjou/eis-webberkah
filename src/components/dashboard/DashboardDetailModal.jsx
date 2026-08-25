import React from "react";

import {
  MdAccountBalanceWallet,
  MdClose,
  MdDescription,
  MdErrorOutline,
  MdReceiptLong,
  MdWarningAmber,
  MdWorkOutline,
} from "react-icons/md";

const DashboardDetailModal = ({ open, type, onClose }) => {
  if (!open) {
    return null;
  }

  /*
   * ============================================================
   * MODAL CONFIGURATION
   * ============================================================
   */

  const config = {
    activeWork: {
      title: "Active Work",
      description: "Daftar pekerjaan yang saat ini sedang berjalan.",
      icon: <MdWorkOutline size={20} />,
      type: "default",
    },

    delayedWork: {
      title: "Delayed Work",
      description:
        "Pekerjaan yang mengalami keterlambatan dan membutuhkan perhatian.",
      icon: <MdErrorOutline size={20} />,
      type: "danger",
    },

    atRisk: {
      title: "At Risk",
      description:
        "Pekerjaan yang berpotensi mengalami masalah dalam prosesnya.",
      icon: <MdWarningAmber size={20} />,
      type: "warning",
    },

    pendingContract: {
      title: "Pending Contract",
      description: "Pekerjaan yang masih menunggu proses kontrak.",
      icon: <MdDescription size={20} />,
      type: "warning",
    },

    pendingInvoice: {
      title: "Pending Invoice",
      description:
        "Invoice yang belum selesai diproses atau belum diterbitkan.",
      icon: <MdReceiptLong size={20} />,
      type: "warning",
    },

    overduePayment: {
      title: "Overdue Payment",
      description:
        "Invoice yang telah melewati due date dan masih memiliki outstanding.",
      icon: <MdAccountBalanceWallet size={20} />,
      type: "danger",
    },
  };

  const current = config[type];

  if (!current) {
    return null;
  }

  /*
   * ============================================================
   * HEADER STYLE
   * ============================================================
   */

  const getHeaderStyle = () => {
    switch (current.type) {
      case "success":
        return {
          icon: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
          accent: "text-emerald-600 dark:text-emerald-400",
        };

      case "warning":
        return {
          icon: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
          accent: "text-amber-600 dark:text-amber-400",
        };

      case "danger":
        return {
          icon: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
          accent: "text-red-600 dark:text-red-400",
        };

      default:
        return {
          icon: "bg-custom-merah/10 text-custom-merah dark:bg-custom-cerah/10 dark:text-custom-cerah",
          accent: "text-custom-merah dark:text-custom-cerah",
        };
    }
  };

  const style = getHeaderStyle();

  /*
   * ============================================================
   * RENDER
   * ============================================================
   */

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#2C2129]">
        {/* ==================================================
            HEADER
        =================================================== */}

        <div className="flex shrink-0 items-start justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5 md:px-6">
          <div className="flex min-w-0 items-start gap-3">
            {/* Icon */}

            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
            >
              {current.icon}
            </div>

            {/* Title */}

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-custom-gelap dark:text-white">
                {current.title}
              </h2>

              <p className="mt-1 text-[10px] leading-relaxed text-gray-400">
                {current.description}
              </p>
            </div>
          </div>

          {/* Close */}

          <button
            type="button"
            onClick={onClose}
            className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 transition-colors hover:bg-gray-100 hover:text-custom-gelap dark:hover:bg-white/5 dark:hover:text-white"
            aria-label="Tutup"
          >
            <MdClose size={20} />
          </button>
        </div>

        {/* ==================================================
            CONTENT
        =================================================== */}

        <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6">
          {type === "activeWork" && <ActiveWorkContent />}

          {type === "delayedWork" && <DelayedWorkContent />}

          {type === "atRisk" && <AtRiskContent />}

          {type === "pendingContract" && <PendingContractContent />}

          {type === "pendingInvoice" && <PendingInvoiceContent />}

          {type === "overduePayment" && <OverduePaymentContent />}
        </div>

        {/* ==================================================
            FOOTER
        =================================================== */}

        <div className="flex shrink-0 items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-3 dark:border-white/5 dark:bg-white/[0.02]">
          <p className="text-[9px] text-gray-400">Dashboard EIS</p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-custom-merah px-4 py-2 text-[10px] font-bold text-white transition-all hover:bg-custom-merah-terang active:scale-95 dark:bg-custom-merah-terang"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   REUSABLE TABLE
============================================================ */

const DetailTable = ({ columns, rows }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-white/5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 dark:border-white/5 dark:bg-white/[0.02]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 text-[8px] font-bold uppercase tracking-wider text-gray-400 ${
                    column.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.02]"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-3 text-[10px] ${
                      column.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ============================================================
   ACTIVE WORK
============================================================ */

const ActiveWorkContent = () => {
  const rows = [
    {
      id: 1,
      code: "WRK-2026-001",
      name: "Generator Maintenance",
      client: "PT ABC",
      stage: "Execution",
      progress: "65%",
    },
    {
      id: 2,
      code: "WRK-2026-002",
      name: "Panel Installation",
      client: "PT XYZ",
      stage: "Execution",
      progress: "45%",
    },
    {
      id: 3,
      code: "WRK-2026-003",
      name: "Electrical Inspection",
      client: "PT DEF",
      stage: "Completion",
      progress: "90%",
    },
    {
      id: 4,
      code: "WRK-2026-004",
      name: "Generator Service",
      client: "PT GHI",
      stage: "Execution",
      progress: "55%",
    },
  ];

  const columns = [
    {
      key: "code",
      label: "Kode",
    },
    {
      key: "name",
      label: "Pekerjaan",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "stage",
      label: "Tahap",
    },
    {
      key: "progress",
      label: "Progress",
      align: "right",
      render: (row) => (
        <span className="font-bold text-custom-merah dark:text-custom-cerah">
          {row.progress}
        </span>
      ),
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

/* ============================================================
   DELAYED WORK
============================================================ */

const DelayedWorkContent = () => {
  const rows = [
    {
      id: 1,
      code: "WRK-2026-001",
      name: "Generator Maintenance",
      client: "PT ABC",
      reason: "Menunggu material",
      delay: "10 hari",
    },
    {
      id: 2,
      code: "WRK-2026-003",
      name: "Electrical Inspection",
      client: "PT DEF",
      reason: "Dokumen belum lengkap",
      delay: "5 hari",
    },
    {
      id: 3,
      code: "WRK-2026-004",
      name: "Generator Service",
      client: "PT GHI",
      reason: "Menunggu pembayaran",
      delay: "15 hari",
    },
  ];

  const columns = [
    {
      key: "code",
      label: "Kode",
    },
    {
      key: "name",
      label: "Pekerjaan",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "reason",
      label: "Alasan",
    },
    {
      key: "delay",
      label: "Delay",
      align: "right",
      render: (row) => (
        <span className="font-bold text-red-600 dark:text-red-400">
          {row.delay}
        </span>
      ),
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

/* ============================================================
   AT RISK
============================================================ */

const AtRiskContent = () => {
  const rows = [
    {
      id: 1,
      code: "WRK-2026-002",
      name: "Panel Installation",
      client: "PT XYZ",
      reason: "Menunggu material",
      stage: "Execution",
    },
    {
      id: 2,
      code: "WRK-2026-005",
      name: "Routine Maintenance",
      client: "PT MNO",
      reason: "Progress di bawah target",
      stage: "Execution",
    },
    {
      id: 3,
      code: "WRK-2026-006",
      name: "Electrical Upgrade",
      client: "PT JKL",
      reason: "Perubahan scope",
      stage: "Penawaran",
    },
  ];

  const columns = [
    {
      key: "code",
      label: "Kode",
    },
    {
      key: "name",
      label: "Pekerjaan",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "stage",
      label: "Tahap",
    },
    {
      key: "reason",
      label: "Indikasi",
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

/* ============================================================
   PENDING CONTRACT
============================================================ */

const PendingContractContent = () => {
  const rows = [
    {
      id: 1,
      code: "WRK-2026-007",
      name: "Generator Maintenance",
      client: "PT ABC",
      offerStatus: "Diterima",
      waiting: "10 hari",
    },
    {
      id: 2,
      code: "WRK-2026-008",
      name: "Panel Installation",
      client: "PT XYZ",
      offerStatus: "Menang",
      waiting: "7 hari",
    },
  ];

  const columns = [
    {
      key: "code",
      label: "Kode",
    },
    {
      key: "name",
      label: "Pekerjaan",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "offerStatus",
      label: "Status Penawaran",
    },
    {
      key: "waiting",
      label: "Menunggu",
      align: "right",
      render: (row) => (
        <span className="font-bold text-amber-600 dark:text-amber-400">
          {row.waiting}
        </span>
      ),
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

/* ============================================================
   PENDING INVOICE
============================================================ */

const PendingInvoiceContent = () => {
  const rows = [
    {
      id: 1,
      number: "INV-2026-001",
      work: "Generator Maintenance",
      client: "PT ABC",
      value: "Rp 250 Jt",
      status: "Belum Diproses",
    },
    {
      id: 2,
      number: "INV-2026-002",
      work: "Panel Installation",
      client: "PT XYZ",
      value: "Rp 240 Jt",
      status: "Dokumen Kurang",
    },
    {
      id: 3,
      number: "INV-2026-003",
      work: "Electrical Inspection",
      client: "PT DEF",
      value: "Rp 125 Jt",
      status: "Belum Diterbitkan",
    },
  ];

  const columns = [
    {
      key: "number",
      label: "Invoice",
    },
    {
      key: "work",
      label: "Pekerjaan",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "value",
      label: "Nilai",
      align: "right",
      render: (row) => (
        <span className="font-bold text-amber-600 dark:text-amber-400">
          {row.value}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

/* ============================================================
   OVERDUE PAYMENT
============================================================ */

const OverduePaymentContent = () => {
  const rows = [
    {
      id: 1,
      number: "INV-2026-001",
      client: "PT ABC",
      outstanding: "Rp 250 Jt",
      aging: "10 hari",
    },
    {
      id: 2,
      number: "INV-2026-003",
      client: "PT DEF",
      outstanding: "Rp 125 Jt",
      aging: "36 hari",
    },
    {
      id: 3,
      number: "INV-2026-004",
      client: "PT GHI",
      outstanding: "Rp 175 Jt",
      aging: "26 hari",
    },
  ];

  const columns = [
    {
      key: "number",
      label: "Invoice",
    },
    {
      key: "client",
      label: "Client",
    },
    {
      key: "outstanding",
      label: "Outstanding",
      align: "right",
    },
    {
      key: "aging",
      label: "Aging",
      align: "right",
      render: (row) => (
        <span className="font-bold text-red-600 dark:text-red-400">
          {row.aging}
        </span>
      ),
    },
  ];

  return <DetailTable columns={columns} rows={rows} />;
};

export default DashboardDetailModal;
