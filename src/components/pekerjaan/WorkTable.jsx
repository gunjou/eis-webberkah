import React from "react";
import {
  MdArrowForward,
  MdErrorOutline,
  MdWarningAmber,
  MdCheckCircleOutline,
} from "react-icons/md";

const WorkTable = ({ data, onSelect }) => {
  const stageLabels = {
    PENAWARAN: "Penawaran",
    CONTRACT: "Kontrak",
    EXECUTION: "Pelaksanaan",
    COMPLETION: "Penyelesaian",
    INVOICE: "Invoice",
    PAYMENT: "Pembayaran",
    CLOSED: "Closed",
  };

  const workTypeLabels = {
    TENDER: "Tender",
    MAINTENANCE: "Maintenance",
  };

  const getHealthStyle = (health) => {
    switch (health) {
      case "DELAYED":
        return {
          wrapper:
            "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/10",
          icon: <MdErrorOutline size={14} />,
        };

      case "AT_RISK":
        return {
          wrapper:
            "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/10",
          icon: <MdWarningAmber size={14} />,
        };

      case "HEALTHY":
      default:
        return {
          wrapper:
            "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/10",
          icon: <MdCheckCircleOutline size={14} />,
        };
    }
  };

  const formatCurrency = (value) => {
    if (value === null || value === undefined) {
      return "-";
    }

    if (value >= 1_000_000_000) {
      return `Rp ${(value / 1_000_000_000).toFixed(2).replace(".", ",")} M`;
    }

    if (value >= 1_000_000) {
      return `Rp ${(value / 1_000_000).toFixed(0).replace(".", ",")} Jt`;
    }

    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  const formatDate = (value) => {
    if (!value) {
      return "-";
    }

    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(value));
  };

  if (data.length === 0) {
    return (
      <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-white/5">
            <MdErrorOutline size={24} />
          </div>

          <p className="mt-4 text-sm font-semibold text-custom-gelap dark:text-white">
            Tidak ada pekerjaan ditemukan
          </p>

          <p className="mt-1 max-w-sm text-xs text-gray-400">
            Coba ubah kata pencarian atau filter yang digunakan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      {/* Table Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <div>
          <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
            Daftar Pekerjaan
          </h2>

          <p className="mt-1 text-[10px] text-gray-400">
            Monitoring pekerjaan berdasarkan status dan health.
          </p>
        </div>

        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[9px] font-bold text-gray-500 dark:bg-white/5 dark:text-gray-400">
          {data.length} pekerjaan
        </span>
      </div>

      {/* Desktop Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/70 dark:border-white/5 dark:bg-white/[0.02]">
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Pekerjaan
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Client
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Jenis
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Tahapan
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Health
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Progress
              </th>

              <th className="px-4 py-3 text-right text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Nilai
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Target
              </th>

              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {data.map((item) => {
              const healthStyle = getHealthStyle(item.health);

              return (
                <tr
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className="group cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.025]"
                >
                  {/* Work */}
                  <td className="px-5 py-4">
                    <div className="max-w-[220px]">
                      <p className="truncate text-xs font-semibold text-custom-gelap transition-colors group-hover:text-custom-merah dark:text-white dark:group-hover:text-custom-cerah">
                        {item.name}
                      </p>

                      {item.code && (
                        <p className="mt-1 text-[9px] font-medium text-gray-400">
                          {item.code}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Client */}
                  <td className="px-4 py-4">
                    <p className="max-w-[150px] truncate text-[10px] font-medium text-gray-600 dark:text-gray-300">
                      {item.client}
                    </p>
                  </td>

                  {/* Work Type */}
                  <td className="px-4 py-4">
                    <span className="rounded-lg bg-gray-100 px-2 py-1 text-[9px] font-semibold text-gray-500 dark:bg-white/5 dark:text-gray-400">
                      {workTypeLabels[item.workType] || item.workType}
                    </span>
                  </td>

                  {/* Stage */}
                  <td className="px-4 py-4">
                    <p className="text-[10px] font-medium text-gray-600 dark:text-gray-300">
                      {stageLabels[item.stage] || item.stage}
                    </p>
                  </td>

                  {/* Health */}
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[8px] font-bold ${healthStyle.wrapper}`}
                    >
                      {healthStyle.icon}

                      {item.health.replace("_", " ")}
                    </span>
                  </td>

                  {/* Progress */}
                  <td className="px-4 py-4">
                    <div className="w-[90px]">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="text-[9px] font-semibold text-gray-500 dark:text-gray-400">
                          {item.progress}%
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-custom-merah transition-all dark:bg-custom-cerah"
                          style={{
                            width: `${item.progress}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Value */}
                  <td className="px-4 py-4 text-right">
                    <p className="whitespace-nowrap text-[10px] font-semibold text-custom-gelap dark:text-white">
                      {formatCurrency(item.value)}
                    </p>
                  </td>

                  {/* Deadline */}
                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-[10px] font-medium text-gray-500 dark:text-gray-400">
                      {formatDate(item.deadline)}
                    </p>
                  </td>

                  {/* Action */}
                  <td className="px-4 py-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-300 transition-all group-hover:bg-custom-merah/10 group-hover:text-custom-merah dark:text-gray-600 dark:group-hover:bg-custom-cerah/10 dark:group-hover:text-custom-cerah">
                      <MdArrowForward size={17} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkTable;
