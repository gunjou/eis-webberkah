import React from "react";
import {
  MdArrowForward,
  MdCheckCircleOutline,
  MdErrorOutline,
  MdWarningAmber,
} from "react-icons/md";

const InvoiceTable = ({ data, onSelect }) => {
  const formatCurrency = (value) => {
    if (!value) {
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

  const getPaymentStyle = (status) => {
    switch (status) {
      case "LUNAS":
        return "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400";

      case "SEBAGIAN_DIBAYAR":
        return "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400";

      case "BELUM_DIBAYAR":
        return "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400";

      default:
        return "bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400";
    }
  };

  const getHealthStyle = (health) => {
    switch (health) {
      case "DELAYED":
        return {
          className:
            "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/10",
          icon: <MdErrorOutline size={13} />,
        };

      case "AT_RISK":
        return {
          className:
            "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/10",
          icon: <MdWarningAmber size={13} />,
        };

      default:
        return {
          className:
            "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/10",
          icon: <MdCheckCircleOutline size={13} />,
        };
    }
  };

  const getAgingStyle = (agingDays) => {
    if (agingDays === null || agingDays === undefined) {
      return "text-gray-400";
    }

    if (agingDays <= 0) {
      return "text-emerald-600 dark:text-emerald-400";
    }

    if (agingDays <= 30) {
      return "text-amber-600 dark:text-amber-400";
    }

    return "text-red-600 dark:text-red-400";
  };

  if (data.length === 0) {
    return (
      <div className="rounded-[28px] border border-gray-200 bg-white p-12 text-center shadow-sm dark:border-white/5 dark:bg-[#30262D]">
        <p className="text-sm font-semibold text-custom-gelap dark:text-white">
          Tidak ada invoice ditemukan
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Coba ubah filter atau kata pencarian.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <div>
          <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
            Daftar Invoice
          </h2>

          <p className="mt-1 text-[10px] text-gray-400">
            Monitoring invoice dan status pembayaran.
          </p>
        </div>

        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[9px] font-bold text-gray-500 dark:bg-white/5 dark:text-gray-400">
          {data.length} invoice
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/70 dark:border-white/5 dark:bg-white/[0.02]">
              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Invoice
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Pekerjaan
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Client
              </th>

              <th className="px-4 py-3 text-right text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Nilai
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Payment
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Health
              </th>

              <th className="px-4 py-3 text-left text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Due Date
              </th>

              <th className="px-4 py-3 text-right text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                Aging
              </th>

              <th className="px-4 py-3" />
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-white/5">
            {data.map((item) => {
              const health = getHealthStyle(item.health);

              return (
                <tr
                  key={item.id}
                  onClick={() => onSelect(item)}
                  className="group cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.025]"
                >
                  {/* Invoice */}
                  <td className="px-5 py-4">
                    <p className="text-xs font-semibold text-custom-gelap group-hover:text-custom-merah dark:text-white dark:group-hover:text-custom-cerah">
                      {item.number}
                    </p>

                    <p className="mt-1 text-[9px] text-gray-400">
                      {formatDate(item.invoiceDate)}
                    </p>
                  </td>

                  {/* Work */}
                  <td className="px-4 py-4">
                    <p className="max-w-[200px] truncate text-[10px] font-medium text-gray-600 dark:text-gray-300">
                      {item.workName}
                    </p>

                    <p className="mt-1 text-[9px] text-gray-400">
                      {item.workCode}
                    </p>
                  </td>

                  {/* Client */}
                  <td className="px-4 py-4">
                    <p className="max-w-[140px] truncate text-[10px] font-medium text-gray-600 dark:text-gray-300">
                      {item.client}
                    </p>
                  </td>

                  {/* Value */}
                  <td className="px-4 py-4 text-right">
                    <p className="whitespace-nowrap text-[10px] font-semibold text-custom-gelap dark:text-white">
                      {formatCurrency(item.value)}
                    </p>

                    {item.remainingValue > 0 && (
                      <p className="mt-1 whitespace-nowrap text-[8px] text-red-500 dark:text-red-400">
                        Sisa {formatCurrency(item.remainingValue)}
                      </p>
                    )}
                  </td>

                  {/* Payment */}
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-lg px-2 py-1 text-[8px] font-bold ${getPaymentStyle(
                        item.paymentStatus,
                      )}`}
                    >
                      {item.paymentStatus.replace("_", " ")}
                    </span>
                  </td>

                  {/* Health */}
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[8px] font-bold ${health.className}`}
                    >
                      {health.icon}
                      {item.health.replace("_", " ")}
                    </span>
                  </td>

                  {/* Due Date */}
                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-[10px] font-medium text-gray-500 dark:text-gray-400">
                      {formatDate(item.dueDate)}
                    </p>

                    {item.agingDays > 0 && (
                      <p className="mt-1 text-[8px] font-semibold text-red-500 dark:text-red-400">
                        Overdue
                      </p>
                    )}
                  </td>

                  {/* Aging */}
                  <td className="px-4 py-4 text-right">
                    <p
                      className={`whitespace-nowrap text-[10px] font-bold ${getAgingStyle(
                        item.agingDays,
                      )}`}
                    >
                      {item.agingDays <= 0
                        ? "Current"
                        : `${item.agingDays} hari`}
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

export default InvoiceTable;
