import React, { useMemo, useState } from "react";
import { MdWorkOutline } from "react-icons/md";

import WorkSummary from "../components/pekerjaan/WorkSummary";
import WorkFilters from "../components/pekerjaan/WorkFilters";
import WorkTable from "../components/pekerjaan/WorkTable";
import WorkDetailModal from "../components/pekerjaan/WorkDetailModal";

const WorkPage = () => {
  const workData = [
    {
      id: 1,
      code: "WRK-2026-001",
      name: "Generator Maintenance",
      client: "PT ABC",
      workType: "MAINTENANCE",
      status: "ACTIVE",
      stage: "CONTRACT",
      health: "DELAYED",
      reason: "Menunggu kontrak",
      days: 10,
      nextAction: "Follow up dokumen kontrak",
      progress: 45,
      value: 250000000,
      startDate: "2026-07-01",
      deadline: "2026-09-15",

      contract: {
        status: "PENDING",
        number: null,
        value: null,
        date: null,
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },

    {
      id: 2,
      code: "WRK-2026-002",
      name: "Panel Installation",
      client: "PT XYZ",
      workType: "TENDER",
      status: "ACTIVE",
      stage: "EXECUTION",
      health: "AT_RISK",
      reason: "Progress pekerjaan di bawah target",
      days: 5,
      nextAction: "Follow up progress lapangan",
      progress: 68,
      value: 480000000,
      startDate: "2026-07-15",
      deadline: "2026-10-02",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-002",
        value: 480000000,
        date: "2026-07-10",
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },

    {
      id: 3,
      code: "WRK-2026-003",
      name: "Electrical Inspection",
      client: "PT DEF",
      workType: "MAINTENANCE",
      status: "ACTIVE",
      stage: "INVOICE",
      health: "DELAYED",
      reason: "Invoice belum diterbitkan",
      days: 7,
      nextAction: "Follow up penerbitan invoice",
      progress: 92,
      value: 125000000,
      startDate: "2026-06-20",
      deadline: "2026-08-30",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-003",
        value: 125000000,
        date: "2026-06-15",
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },

    {
      id: 4,
      code: "WRK-2026-004",
      name: "Generator Service",
      client: "PT GHI",
      workType: "MAINTENANCE",
      status: "ACTIVE",
      stage: "PAYMENT",
      health: "DELAYED",
      reason: "Pembayaran belum diterima",
      days: 12,
      nextAction: "Follow up pembayaran client",
      progress: 100,
      value: 175000000,
      startDate: "2026-06-01",
      deadline: "2026-08-20",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-004",
        value: 175000000,
        date: "2026-05-25",
      },

      invoice: {
        status: "OVERDUE",
        number: "INV-2026-004",
        value: 175000000,
        dueDate: "2026-08-08",
      },
    },

    {
      id: 5,
      code: "WRK-2026-005",
      name: "Electrical Panel Upgrade",
      client: "PT JKL",
      workType: "TENDER",
      status: "ACTIVE",
      stage: "PENAWARAN",
      health: "HEALTHY",
      reason: null,
      days: 0,
      nextAction: "Menunggu hasil tender",
      progress: 15,
      value: 620000000,
      startDate: "2026-08-01",
      deadline: "2026-11-10",

      contract: {
        status: "PENDING",
        number: null,
        value: null,
        date: null,
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },

    {
      id: 6,
      code: "WRK-2026-006",
      name: "Routine Electrical Maintenance",
      client: "PT MNO",
      workType: "MAINTENANCE",
      status: "ACTIVE",
      stage: "EXECUTION",
      health: "HEALTHY",
      reason: null,
      days: 0,
      nextAction: "Monitoring pekerjaan",
      progress: 72,
      value: 90000000,
      startDate: "2026-07-20",
      deadline: "2026-09-05",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-006",
        value: 90000000,
        date: "2026-07-15",
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },

    {
      id: 7,
      code: "WRK-2026-007",
      name: "Electrical System Inspection",
      client: "PT PQR",
      workType: "MAINTENANCE",
      status: "CLOSED",
      stage: "CLOSED",
      health: "HEALTHY",
      reason: null,
      days: 0,
      nextAction: "Pekerjaan selesai",
      progress: 100,
      value: 210000000,
      startDate: "2026-05-01",
      deadline: "2026-07-20",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-007",
        value: 210000000,
        date: "2026-04-25",
      },

      invoice: {
        status: "PAID",
        number: "INV-2026-007",
        value: 210000000,
        dueDate: "2026-07-30",
      },
    },

    {
      id: 8,
      code: "WRK-2026-008",
      name: "Factory Power Upgrade",
      client: "PT STU",
      workType: "TENDER",
      status: "ACTIVE",
      stage: "EXECUTION",
      health: "HEALTHY",
      reason: null,
      days: 0,
      nextAction: "Monitoring progress",
      progress: 54,
      value: 850000000,
      startDate: "2026-08-10",
      deadline: "2026-12-01",

      contract: {
        status: "ACTIVE",
        number: "CTR-2026-008",
        value: 850000000,
        date: "2026-08-05",
      },

      invoice: {
        status: "PENDING",
        number: null,
        value: null,
        dueDate: null,
      },
    },
  ];

  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    health: "all",
    workType: "all",
  });

  const [selectedWork, setSelectedWork] = useState(null);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleResetFilter = () => {
    setFilters({
      search: "",
      status: "all",
      health: "all",
      workType: "all",
    });
  };

  const filteredData = useMemo(() => {
    return workData.filter((item) => {
      const searchValue = filters.search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        item.name.toLowerCase().includes(searchValue) ||
        item.client.toLowerCase().includes(searchValue) ||
        item.code.toLowerCase().includes(searchValue);

      const matchesStatus =
        filters.status === "all" ||
        item.status.toLowerCase() === filters.status;

      const matchesHealth =
        filters.health === "all" ||
        item.health.toLowerCase() === filters.health.replace("-", "_");

      const matchesWorkType =
        filters.workType === "all" ||
        item.workType.toLowerCase() === filters.workType;

      return matchesSearch && matchesStatus && matchesHealth && matchesWorkType;
    });
  }, [filters]);

  const summary = {
    total: workData.length,

    active: workData.filter((item) => item.status === "ACTIVE").length,

    delayed: workData.filter((item) => item.health === "DELAYED").length,

    atRisk: workData.filter((item) => item.health === "AT_RISK").length,
  };

  return (
    <>
      <div className="space-y-5">
        {/* Summary */}
        <WorkSummary data={summary} />

        {/* Filter */}
        <WorkFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilter}
        />

        {/* Table */}
        <WorkTable
          data={filteredData}
          onSelect={(work) => setSelectedWork(work)}
        />
      </div>

      {/* Detail Modal */}
      {selectedWork && (
        <WorkDetailModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      )}
    </>
  );
};

export default WorkPage;
