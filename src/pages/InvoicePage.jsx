import React, { useMemo, useState } from "react";
import { MdReceiptLong } from "react-icons/md";

import InvoiceSummary from "../components/invoice/InvoiceSummary";
import InvoiceFilters from "../components/invoice/InvoiceFilters";
import InvoiceTable from "../components/invoice/InvoiceTable";
import InvoiceDetailModal from "../components/invoice/InvoiceDetailModal";

const InvoicePage = () => {
  const invoiceData = [
    {
      id: 1,
      number: "INV-2026-001",

      workName: "Generator Maintenance",
      workCode: "WRK-2026-001",

      contractNumber: "CTR-2026-001",
      contractValue: 250000000,

      client: "PT ABC",

      value: 250000000,
      paidValue: 0,
      remainingValue: 250000000,

      paymentStatus: "BELUM_DIBAYAR",
      health: "DELAYED",

      invoiceDate: "2026-07-15",
      dueDate: "2026-08-15",

      agingDays: 10,

      reason: "Pembayaran belum diterima",
      nextAction: "Follow up pembayaran client",
    },

    {
      id: 2,
      number: "INV-2026-002",

      workName: "Panel Installation",
      workCode: "WRK-2026-002",

      contractNumber: "CTR-2026-002",
      contractValue: 480000000,

      client: "PT XYZ",

      value: 480000000,
      paidValue: 240000000,
      remainingValue: 240000000,

      paymentStatus: "SEBAGIAN_DIBAYAR",
      health: "AT_RISK",

      invoiceDate: "2026-07-20",
      dueDate: "2026-09-01",

      agingDays: 0,

      reason: "Sebagian pembayaran telah diterima",
      nextAction: "Follow up sisa pembayaran",
    },

    {
      id: 3,
      number: "INV-2026-003",

      workName: "Electrical Inspection",
      workCode: "WRK-2026-003",

      contractNumber: "CTR-2026-003",
      contractValue: 125000000,

      client: "PT DEF",

      value: 125000000,
      paidValue: 0,
      remainingValue: 125000000,

      paymentStatus: "BELUM_DIBAYAR",
      health: "DELAYED",

      invoiceDate: "2026-06-20",
      dueDate: "2026-07-20",

      agingDays: 36,

      reason: "Invoice overdue",
      nextAction: "Follow up pembayaran client",
    },

    {
      id: 4,
      number: "INV-2026-004",

      workName: "Generator Service",
      workCode: "WRK-2026-004",

      contractNumber: "CTR-2026-004",
      contractValue: 175000000,

      client: "PT GHI",

      value: 175000000,
      paidValue: 0,
      remainingValue: 175000000,

      paymentStatus: "BELUM_DIBAYAR",
      health: "DELAYED",

      invoiceDate: "2026-06-30",
      dueDate: "2026-07-30",

      agingDays: 26,

      reason: "Pembayaran melewati due date",
      nextAction: "Follow up finance client",
    },

    {
      id: 5,
      number: "INV-2026-005",

      workName: "Routine Electrical Maintenance",
      workCode: "WRK-2026-006",

      contractNumber: "CTR-2026-006",
      contractValue: 90000000,

      client: "PT MNO",

      value: 90000000,
      paidValue: 90000000,
      remainingValue: 0,

      paymentStatus: "LUNAS",
      health: "HEALTHY",

      invoiceDate: "2026-07-25",
      dueDate: "2026-08-25",

      agingDays: 0,

      reason: null,
      nextAction: "Pembayaran selesai",
    },

    {
      id: 6,
      number: "INV-2026-006",

      workName: "Factory Power Upgrade",
      workCode: "WRK-2026-008",

      contractNumber: "CTR-2026-006",
      contractValue: 850000000,

      client: "PT STU",

      value: 425000000,
      paidValue: 425000000,
      remainingValue: 0,

      paymentStatus: "LUNAS",
      health: "HEALTHY",

      invoiceDate: "2026-08-10",
      dueDate: "2026-09-10",

      agingDays: 0,

      reason: null,
      nextAction: "Pembayaran selesai",
    },

    {
      id: 7,
      number: "INV-2026-007",

      workName: "Electrical System Inspection",
      workCode: "WRK-2026-007",

      contractNumber: "CTR-2026-007",
      contractValue: 210000000,

      client: "PT PQR",

      value: 210000000,
      paidValue: 210000000,
      remainingValue: 0,

      paymentStatus: "LUNAS",
      health: "HEALTHY",

      invoiceDate: "2026-07-01",
      dueDate: "2026-07-31",

      agingDays: 0,

      reason: null,
      nextAction: "Pembayaran selesai",
    },

    {
      id: 8,
      number: "INV-2026-008",

      workName: "Electrical Panel Upgrade",
      workCode: "WRK-2026-009",

      contractNumber: "CTR-2026-009",
      contractValue: 620000000,

      client: "PT XYZ",

      value: 310000000,
      paidValue: 100000000,
      remainingValue: 210000000,

      paymentStatus: "SEBAGIAN_DIBAYAR",
      health: "AT_RISK",

      invoiceDate: "2026-08-01",
      dueDate: "2026-09-01",

      agingDays: 0,

      reason: "Menunggu pelunasan invoice",
      nextAction: "Follow up sisa pembayaran",
    },
  ];

  const [filters, setFilters] = useState({
    search: "",
    paymentStatus: "all",
    health: "all",
    client: "all",
    aging: "all",
  });

  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      search: "",
      paymentStatus: "all",
      health: "all",
      client: "all",
      aging: "all",
    });
  };

  const filteredData = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return invoiceData.filter((item) => {
      const matchesSearch =
        !search ||
        item.number.toLowerCase().includes(search) ||
        item.workName.toLowerCase().includes(search) ||
        item.workCode.toLowerCase().includes(search) ||
        item.client.toLowerCase().includes(search);

      const matchesPayment =
        filters.paymentStatus === "all" ||
        item.paymentStatus === filters.paymentStatus;

      const matchesHealth =
        filters.health === "all" ||
        item.health.toLowerCase() === filters.health.replace("-", "_");

      const matchesClient =
        filters.client === "all" || item.client === filters.client;

      let matchesAging = true;

      if (filters.aging === "current") {
        matchesAging = item.agingDays <= 0;
      }

      if (filters.aging === "1-30") {
        matchesAging = item.agingDays >= 1 && item.agingDays <= 30;
      }

      if (filters.aging === "31-60") {
        matchesAging = item.agingDays >= 31 && item.agingDays <= 60;
      }

      if (filters.aging === "61-90") {
        matchesAging = item.agingDays >= 61 && item.agingDays <= 90;
      }

      if (filters.aging === "90+") {
        matchesAging = item.agingDays > 90;
      }

      return (
        matchesSearch &&
        matchesPayment &&
        matchesHealth &&
        matchesClient &&
        matchesAging
      );
    });
  }, [filters]);

  const summary = {
    total: invoiceData.length,

    totalValue: invoiceData.reduce((total, item) => total + item.value, 0),

    outstandingValue: invoiceData.reduce(
      (total, item) => total + item.remainingValue,
      0,
    ),

    overdueValue: invoiceData
      .filter((item) => item.agingDays > 0)
      .reduce((total, item) => total + item.remainingValue, 0),

    paidValue: invoiceData.reduce((total, item) => total + item.paidValue, 0),
  };

  return (
    <>
      <div className="space-y-5">
        {/* Summary */}
        <InvoiceSummary data={summary} />

        {/* Filters */}
        <InvoiceFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* Table */}
        <InvoiceTable
          data={filteredData}
          onSelect={(invoice) => setSelectedInvoice(invoice)}
        />
      </div>

      {/* Detail Modal */}
      {selectedInvoice && (
        <InvoiceDetailModal
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </>
  );
};

export default InvoicePage;
