import React, { useState } from "react";

import SummaryCard from "../components/dashboard/SummaryCard";
import AttentionTable from "../components/dashboard/AttentionTable";
import LifecycleCard from "../components/dashboard/LifecycleCard";
import FinancialCard from "../components/dashboard/FinancialCard";
import DashboardDetailModal from "../components/dashboard/DashboardDetailModal";

import {
  MdWorkOutline,
  MdErrorOutline,
  MdWarningAmber,
  MdDescription,
  MdReceiptLong,
  MdAccountBalanceWallet,
} from "react-icons/md";

const DashboardPage = () => {
  /*
   * ============================================================
   * STATE
   * ============================================================
   */

  const [selectedSummary, setSelectedSummary] = useState(null);

  /*
   * ============================================================
   * MOCK DATA
   * ============================================================
   *
   * Untuk sementara data masih static.
   * Nantinya bagian ini akan diganti dengan response API.
   */

  const summary = {
    activeWork: 24,
    delayedWork: 4,
    atRisk: 3,
    pendingContract: 2,
    pendingInvoice: 5,
    overduePayment: 7,
    overduePaymentAmount: "Rp 125 Jt",
  };

  const attentionItems = [
    {
      id: 1,
      work: "Generator Maintenance",
      client: "PT ABC",
      stage: "Contract",
      health: "DELAYED",
      reason: "Menunggu kontrak",
      overdue: "10 hari",
    },
    {
      id: 2,
      work: "Panel Installation",
      client: "PT XYZ",
      stage: "Execution",
      health: "AT RISK",
      reason: "Menunggu material",
      overdue: null,
    },
    {
      id: 3,
      work: "Electrical Inspection",
      client: "PT DEF",
      stage: "Invoice",
      health: "DELAYED",
      reason: "Dokumen belum lengkap",
      overdue: "5 hari",
    },
  ];

  const lifecycle = [
    {
      name: "Penawaran",
      value: 3,
    },
    {
      name: "Contract",
      value: 2,
    },
    {
      name: "Execution",
      value: 12,
    },
    {
      name: "Completion",
      value: 3,
    },
    {
      name: "Invoice",
      value: 4,
    },
    {
      name: "Payment",
      value: 7,
    },
    {
      name: "Closed",
      value: 18,
    },
  ];

  const financial = {
    contractValue: "Rp 2,45 M",
    invoiceValue: "Rp 1,87 M",
    paymentValue: "Rp 1,52 M",
    outstandingValue: "Rp 350 Jt",
  };

  /*
   * ============================================================
   * SUMMARY CARDS
   * ============================================================
   *
   * Masing-masing card mempunyai:
   *
   * - title
   * - value
   * - subtitle
   * - icon
   * - type
   * - modal type
   */

  const summaryCards = [
    {
      key: "activeWork",
      title: "Active Work",
      value: summary.activeWork,
      subtitle: "Pekerjaan berjalan",
      icon: <MdWorkOutline size={20} />,
      type: "default",
      modalType: "activeWork",
    },

    {
      key: "delayedWork",
      title: "Delayed Work",
      value: summary.delayedWork,
      subtitle: "Perlu perhatian",
      icon: <MdErrorOutline size={20} />,
      type: "danger",
      modalType: "delayedWork",
    },

    {
      key: "atRisk",
      title: "At Risk",
      value: summary.atRisk,
      subtitle: "Berpotensi bermasalah",
      icon: <MdWarningAmber size={20} />,
      type: "warning",
      modalType: "atRisk",
    },

    {
      key: "pendingContract",
      title: "Pending Contract",
      value: summary.pendingContract,
      subtitle: "Menunggu kontrak",
      icon: <MdDescription size={20} />,
      type: "warning",
      modalType: "pendingContract",
    },

    {
      key: "pendingInvoice",
      title: "Pending Invoice",
      value: summary.pendingInvoice,
      subtitle: "Belum diproses",
      icon: <MdReceiptLong size={20} />,
      type: "warning",
      modalType: "pendingInvoice",
    },

    {
      key: "overduePayment",
      title: "Overdue Payment",
      value: summary.overduePayment,
      subtitle: summary.overduePaymentAmount,
      icon: <MdAccountBalanceWallet size={20} />,
      type: "danger",
      modalType: "overduePayment",
    },
  ];

  /*
   * ============================================================
   * HANDLERS
   * ============================================================
   */

  const handleSummaryClick = (modalType) => {
    setSelectedSummary(modalType);
  };

  const handleCloseSummary = () => {
    setSelectedSummary(null);
  };

  const handleViewAllAttention = () => {
    console.log("Navigate to pekerjaan monitoring");
  };

  /*
   * ============================================================
   * RENDER
   * ============================================================
   */

  return (
    <>
      <div className="space-y-5">
        {/* ====================================================
            WORK TYPE FILTER
        ===================================================== */}

        {/* <div className="flex justify-end">
          <select
            className="h-9 rounded-xl border border-gray-200 bg-white px-3 text-[10px] font-semibold text-gray-600 outline-none transition-all focus:border-custom-merah focus:ring-2 focus:ring-custom-cerah/30 dark:border-white/10 dark:bg-[#30262D] dark:text-gray-300"
            defaultValue="all"
          >
            <option value="all">Semua Jenis Pekerjaan</option>

            <option value="tender">Tender</option>

            <option value="maintenance">Maintenance</option>
          </select>
        </div> */}

        {/* ====================================================
            EXECUTIVE SUMMARY
        ===================================================== */}

        <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {summaryCards.map((card) => (
            <SummaryCard
              key={card.key}
              title={card.title}
              value={card.value}
              subtitle={card.subtitle}
              icon={card.icon}
              type={card.type}
              onClick={() => handleSummaryClick(card.modalType)}
            />
          ))}
        </section>

        {/* ====================================================
            ATTENTION + LIFECYCLE
        ===================================================== */}

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
          <AttentionTable
            data={attentionItems}
            onViewAll={handleViewAllAttention}
          />

          <LifecycleCard data={lifecycle} />
        </section>

        {/* ====================================================
            FINANCIAL
        ===================================================== */}

        <FinancialCard data={financial} />
      </div>

      {/* ======================================================
          SUMMARY DETAIL MODAL
      ======================================================= */}

      <DashboardDetailModal
        open={Boolean(selectedSummary)}
        type={selectedSummary}
        onClose={handleCloseSummary}
      />
    </>
  );
};

export default DashboardPage;
