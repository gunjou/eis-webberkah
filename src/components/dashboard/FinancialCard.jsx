import React from "react";
import { MdAccountBalanceWallet } from "react-icons/md";

const FinancialCard = ({ data }) => {
  const items = [
    {
      label: "Nilai Kontrak",
      value: data.contractValue,
      type: "default",
    },
    {
      label: "Nilai Invoice",
      value: data.invoiceValue,
      type: "default",
    },
    {
      label: "Pembayaran Diterima",
      value: data.paymentValue,
      type: "success",
    },
    {
      label: "Outstanding",
      value: data.outstandingValue,
      type: "danger",
    },
  ];

  const getValueStyle = (type) => {
    if (type === "danger") {
      return "text-red-600 dark:text-red-400";
    }

    if (type === "success") {
      return "text-custom-merah dark:text-custom-cerah";
    }

    return "text-custom-gelap dark:text-white";
  };

  return (
    <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah">
          <MdAccountBalanceWallet size={18} />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
            Ringkasan Keuangan
          </h2>

          <p className="text-[10px] text-gray-400">
            Posisi keuangan dari seluruh pekerjaan yang dipantau.
          </p>
        </div>
      </div>

      {/* Financial values */}
      <div className="grid grid-cols-2 divide-x divide-y divide-gray-100 sm:grid-cols-4 sm:divide-y-0 dark:divide-white/5">
        {items.map((item) => (
          <div key={item.label} className="px-5 py-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-gray-400">
              {item.label}
            </p>

            <p className={`mt-2 text-lg font-bold ${getValueStyle(item.type)}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinancialCard;
