import React from "react";
import { MdArrowForward, MdErrorOutline, MdWarningAmber } from "react-icons/md";

const AttentionTable = ({ data, onViewAll }) => {
  const stageLabels = {
    PENAWARAN: "Penawaran",
    CONTRACT: "Kontrak",
    EXECUTION: "Pelaksanaan",
    COMPLETION: "Penyelesaian",
    INVOICE: "Invoice",
    PAYMENT: "Pembayaran",
    CLOSED: "Closed",

    // Untuk mock data yang masih menggunakan title case
    Penawaran: "Penawaran",
    Contract: "Kontrak",
    Execution: "Pelaksanaan",
    Completion: "Penyelesaian",
    Invoice: "Invoice",
    Payment: "Pembayaran",
    Closed: "Closed",
  };

  const getHealthStyle = (health) => {
    if (health === "DELAYED") {
      return {
        wrapper:
          "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/10",
        icon: <MdErrorOutline size={15} />,
      };
    }

    if (health === "AT RISK") {
      return {
        wrapper:
          "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/10",
        icon: <MdWarningAmber size={15} />,
      };
    }

    return {
      wrapper:
        "bg-gray-50 text-gray-500 border-gray-100 dark:bg-white/5 dark:text-gray-400 dark:border-white/5",
      icon: <MdWarningAmber size={15} />,
    };
  };

  return (
    <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
              <MdErrorOutline size={18} />
            </div>

            <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
              Perlu Perhatian
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-gray-400">
            Pekerjaan yang memerlukan perhatian manajemen.
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="flex items-center gap-1 text-[10px] font-semibold text-custom-merah transition-colors hover:text-custom-merah-terang dark:text-custom-cerah"
        >
          Lihat Semua
          <MdArrowForward size={14} />
        </button>
      </div>

      {/* Items */}
      <div className="divide-y divide-gray-100 dark:divide-white/5">
        {data.length === 0 ? (
          <div className="px-5 py-10 text-center">
            <p className="text-xs font-medium text-gray-400">
              Tidak ada pekerjaan yang memerlukan perhatian.
            </p>
          </div>
        ) : (
          data.map((item) => {
            const healthStyle = getHealthStyle(item.health);

            return (
              <button
                key={item.id}
                type="button"
                className="group flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.025]"
              >
                {/* Status */}
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${healthStyle.wrapper}`}
                >
                  {healthStyle.icon}
                </div>

                {/* Work */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-custom-gelap group-hover:text-custom-merah dark:text-white dark:group-hover:text-custom-cerah">
                    {item.work}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[9px] text-gray-400">
                      {item.client}
                    </span>

                    <span className="text-[9px] text-gray-300 dark:text-gray-600">
                      •
                    </span>

                    <span className="text-[9px] font-medium text-gray-500 dark:text-gray-400">
                      {stageLabels[item.stage] || item.stage}
                    </span>

                    <span
                      className={`rounded-md border px-1.5 py-0.5 text-[8px] font-bold ${healthStyle.wrapper}`}
                    >
                      {item.health}
                    </span>
                  </div>
                </div>

                {/* Reason */}
                <div className="hidden min-w-[150px] max-w-[180px] lg:block">
                  <p className="truncate text-[9px] font-medium text-gray-500 dark:text-gray-400">
                    {item.reason}
                  </p>
                </div>

                {/* Overdue */}
                <div className="w-20 shrink-0 text-right">
                  {item.overdue ? (
                    <p className="text-[10px] font-bold text-red-500 dark:text-red-400">
                      {item.overdue}
                    </p>
                  ) : (
                    <p className="text-[10px] font-medium text-gray-400">—</p>
                  )}
                </div>

                <MdArrowForward
                  size={15}
                  className="shrink-0 text-gray-300 transition-transform group-hover:translate-x-0.5 group-hover:text-custom-merah dark:text-gray-600 dark:group-hover:text-custom-cerah"
                />
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AttentionTable;
