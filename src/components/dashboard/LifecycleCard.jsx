import React from "react";
import { MdAssignmentTurnedIn } from "react-icons/md";

const LifecycleCard = ({ data }) => {
  const stageLabels = {
    PENAWARAN: "Penawaran",
    CONTRACT: "Kontrak",
    EXECUTION: "Pelaksanaan",
    COMPLETION: "Penyelesaian",
    INVOICE: "Invoice",
    PAYMENT: "Pembayaran",
    CLOSED: "Closed",

    Penawaran: "Penawaran",
    Contract: "Kontrak",
    Execution: "Pelaksanaan",
    Completion: "Penyelesaian",
    Invoice: "Invoice",
    Payment: "Pembayaran",
    Closed: "Closed",
  };

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      {/* Header */}
      <div className="border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah">
            <MdAssignmentTurnedIn size={18} />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
              Tahapan Pekerjaan
            </h2>

            <p className="text-[10px] text-gray-400">
              Distribusi pekerjaan berdasarkan tahapan.
            </p>
          </div>
        </div>
      </div>

      {/* Lifecycle */}
      <div className="p-5">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          {data.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-custom-cerah" />

                <span className="truncate text-[10px] font-medium text-gray-500 dark:text-gray-400">
                  {stageLabels[item.name] || item.name}
                </span>
              </div>

              <span className="text-sm font-bold text-custom-gelap dark:text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-dashed border-gray-200 pt-4 dark:border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-medium uppercase tracking-wider text-gray-400">
              Total Pekerjaan
            </span>

            <span className="text-sm font-bold text-custom-merah dark:text-custom-cerah">
              {total}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LifecycleCard;
