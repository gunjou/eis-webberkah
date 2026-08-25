import React from "react";
import {
  MdAccountBalanceWallet,
  MdErrorOutline,
  MdPayments,
  MdReceiptLong,
  MdWarningAmber,
} from "react-icons/md";

const InvoiceSummary = ({ data }) => {
  const formatCurrency = (value) => {
    if (!value) {
      return "Rp 0";
    }

    if (value >= 1_000_000_000) {
      return `Rp ${(value / 1_000_000_000).toFixed(2).replace(".", ",")} M`;
    }

    if (value >= 1_000_000) {
      return `Rp ${(value / 1_000_000).toFixed(0).replace(".", ",")} Jt`;
    }

    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  const items = [
    {
      key: "total",
      label: "Total Invoice",
      value: data.total,
      icon: <MdReceiptLong size={18} />,
      type: "default",
    },
    {
      key: "outstanding",
      label: "Outstanding",
      value: formatCurrency(data.outstandingValue),
      icon: <MdAccountBalanceWallet size={18} />,
      type: "warning",
    },
    {
      key: "overdue",
      label: "Overdue",
      value: formatCurrency(data.overdueValue),
      icon: <MdErrorOutline size={18} />,
      type: "danger",
    },
    {
      key: "paid",
      label: "Lunas",
      value: formatCurrency(data.paidValue),
      icon: <MdPayments size={18} />,
      type: "success",
    },
  ];

  const getStyle = (type) => {
    switch (type) {
      case "success":
        return {
          icon: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
          value: "text-emerald-600 dark:text-emerald-400",
        };

      case "warning":
        return {
          icon: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
          value: "text-amber-600 dark:text-amber-400",
        };

      case "danger":
        return {
          icon: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
          value: "text-red-600 dark:text-red-400",
        };

      default:
        return {
          icon: "bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah",
          value: "text-custom-gelap dark:text-white",
        };
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item) => {
        const style = getStyle(item.type);

        return (
          <div
            key={item.key}
            className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-white/5 dark:bg-[#30262D]"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
            >
              {item.icon}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold uppercase tracking-[0.08em] text-gray-400">
                {item.label}
              </p>

              <p
                className={`mt-1 truncate text-lg font-bold leading-none ${style.value}`}
              >
                {item.value}
              </p>
            </div>
          </div>
        );
      })}

      {/* Total Invoice Value */}
      <div className="col-span-2 flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm md:col-span-4 dark:border-white/5 dark:bg-[#30262D]">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-gray-400">
            Total Nilai Invoice
          </p>

          <p className="mt-1 text-xl font-bold text-custom-gelap dark:text-white">
            {formatCurrency(data.totalValue)}
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="text-[9px] text-gray-400">Seluruh invoice</p>

          <p className="text-[10px] font-semibold text-custom-merah dark:text-custom-cerah">
            Monitoring EIS
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceSummary;
