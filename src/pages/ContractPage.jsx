import React, { useMemo, useState } from "react";
import { MdDescription } from "react-icons/md";

import ContractSummary from "../components/kontrak/ContractSummary";
import ContractFilters from "../components/kontrak/ContractFilters";
import ContractTable from "../components/kontrak/ContractTable";
import ContractDetailModal from "../components/kontrak/ContractDetailModal";

const ContractPage = () => {
  const contractData = [
    {
      id: 1,
      number: "CTR-2026-001",
      workName: "Generator Maintenance",
      workCode: "WRK-2026-001",
      client: "PT ABC",

      value: 250000000,

      status: "PENDING",
      health: "DELAYED",

      contractDate: null,
      startDate: null,
      endDate: null,
      daysToExpiry: null,

      reason: "Dokumen kontrak belum selesai",
      nextAction: "Follow up dokumen kontrak",

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        paymentStatus: null,
      },
    },

    {
      id: 2,
      number: "CTR-2026-002",
      workName: "Panel Installation",
      workCode: "WRK-2026-002",
      client: "PT XYZ",

      value: 480000000,

      status: "ACTIVE",
      health: "AT_RISK",

      contractDate: "2026-07-10",
      startDate: "2026-07-15",
      endDate: "2026-10-02",
      daysToExpiry: 38,

      reason: "Masa kontrak mendekati batas monitoring",
      nextAction: "Review progress pekerjaan",

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        paymentStatus: "Belum Ditagihkan",
      },
    },

    {
      id: 3,
      number: "CTR-2026-003",
      workName: "Electrical Inspection",
      workCode: "WRK-2026-003",
      client: "PT DEF",

      value: 125000000,

      status: "ACTIVE",
      health: "DELAYED",

      contractDate: "2026-06-15",
      startDate: "2026-06-20",
      endDate: "2026-08-30",
      daysToExpiry: 5,

      reason: "Kontrak segera berakhir",
      nextAction: "Review perpanjangan kontrak",

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        paymentStatus: "Belum Ditagihkan",
      },
    },

    {
      id: 4,
      number: "CTR-2026-004",
      workName: "Generator Service",
      workCode: "WRK-2026-004",
      client: "PT GHI",

      value: 175000000,

      status: "ACTIVE",
      health: "DELAYED",

      contractDate: "2026-05-25",
      startDate: "2026-06-01",
      endDate: "2026-08-20",
      daysToExpiry: -5,

      reason: "Kontrak telah melewati tanggal berakhir",
      nextAction: "Follow up status kontrak",

      invoice: {
        status: "OVERDUE",
        number: "INV-2026-004",
        value: 175000000,
        paymentStatus: "Outstanding",
      },
    },

    {
      id: 5,
      number: "CTR-2026-005",
      workName: "Routine Electrical Maintenance",
      workCode: "WRK-2026-006",
      client: "PT MNO",

      value: 90000000,

      status: "ACTIVE",
      health: "HEALTHY",

      contractDate: "2026-07-15",
      startDate: "2026-07-20",
      endDate: "2026-09-05",
      daysToExpiry: 11,

      reason: null,
      nextAction: "Monitoring kontrak",

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        paymentStatus: "Belum Ditagihkan",
      },
    },

    {
      id: 6,
      number: "CTR-2026-006",
      workName: "Factory Power Upgrade",
      workCode: "WRK-2026-008",
      client: "PT STU",

      value: 850000000,

      status: "ACTIVE",
      health: "HEALTHY",

      contractDate: "2026-08-05",
      startDate: "2026-08-10",
      endDate: "2026-12-01",
      daysToExpiry: 98,

      reason: null,
      nextAction: "Monitoring progress pekerjaan",

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        paymentStatus: "Belum Ditagihkan",
      },
    },

    {
      id: 7,
      number: "CTR-2026-007",
      workName: "Electrical System Inspection",
      workCode: "WRK-2026-007",
      client: "PT PQR",

      value: 210000000,

      status: "CLOSED",
      health: "HEALTHY",

      contractDate: "2026-04-25",
      startDate: "2026-05-01",
      endDate: "2026-07-20",
      daysToExpiry: -36,

      reason: null,
      nextAction: "Kontrak selesai",

      invoice: {
        status: "PAID",
        number: "INV-2026-007",
        value: 210000000,
        paymentStatus: "Lunas",
      },
    },
  ];

  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    health: "all",
    client: "all",
  });

  const [selectedContract, setSelectedContract] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      search: "",
      status: "all",
      health: "all",
      client: "all",
    });
  };

  const filteredData = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    return contractData.filter((item) => {
      const matchesSearch =
        !search ||
        item.number.toLowerCase().includes(search) ||
        item.workName.toLowerCase().includes(search) ||
        item.workCode.toLowerCase().includes(search) ||
        item.client.toLowerCase().includes(search);

      const matchesStatus =
        filters.status === "all" ||
        item.status.toLowerCase() === filters.status;

      const matchesHealth =
        filters.health === "all" ||
        item.health.toLowerCase() === filters.health.replace("-", "_");

      const matchesClient =
        filters.client === "all" || item.client === filters.client;

      return matchesSearch && matchesStatus && matchesHealth && matchesClient;
    });
  }, [filters]);

  const summary = {
    total: contractData.length,

    active: contractData.filter((item) => item.status === "ACTIVE").length,

    pending: contractData.filter((item) => item.status === "PENDING").length,

    expiringSoon: contractData.filter(
      (item) =>
        item.daysToExpiry !== null &&
        item.daysToExpiry >= 0 &&
        item.daysToExpiry <= 30,
    ).length,

    totalValue: contractData.reduce(
      (total, item) => total + (item.value || 0),
      0,
    ),
  };

  return (
    <>
      <div className="space-y-5">
        {/* Summary */}
        <ContractSummary data={summary} />

        {/* Filter */}
        <ContractFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* Table */}
        <ContractTable
          data={filteredData}
          onSelect={(contract) => setSelectedContract(contract)}
        />
      </div>

      {/* Detail Modal */}
      {selectedContract && (
        <ContractDetailModal
          contract={selectedContract}
          onClose={() => setSelectedContract(null)}
        />
      )}
    </>
  );
};

export default ContractPage;
