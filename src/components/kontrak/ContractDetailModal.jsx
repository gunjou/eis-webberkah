import React from "react";
import {
  MdCalendarToday,
  MdClose,
  MdDescription,
  MdErrorOutline,
  MdPayments,
  MdReceiptLong,
  MdWarningAmber,
} from "react-icons/md";

const ContractDetailModal = ({ contract, onClose }) => {
  if (!contract) {
    return null;
  }

  const formatCurrency = (value) => {
    if (!value) return "-";

    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  const formatDate = (value) => {
    if (!value) return "-";

    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(value));
  };

  const getHealthStyle = () => {
    switch (contract.health) {
      case "DELAYED":
        return {
          className:
            "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/10",
          icon: <MdErrorOutline size={15} />,
        };

      case "AT_RISK":
        return {
          className:
            "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/10",
          icon: <MdWarningAmber size={15} />,
        };

      default:
        return {
          className:
            "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/10",
          icon: <MdPayments size={15} />,
        };
    }
  };

  const health = getHealthStyle();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#2C2129]">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5 md:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-custom-merah/10 text-custom-merah dark:bg-custom-cerah/10 dark:text-custom-cerah">
              <MdDescription size={21} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-custom-gelap dark:text-white md:text-lg">
                  {contract.number}
                </h2>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[8px] font-bold ${health.className}`}
                >
                  {health.icon}
                  {contract.health.replace("_", " ")}
                </span>
              </div>

              <p className="mt-1 text-[10px] text-gray-400">
                {contract.client}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-custom-gelap dark:hover:bg-white/5 dark:hover:text-white"
          >
            <MdClose size={21} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 md:p-6">
          <div className="space-y-5">
            {/* Main Information */}
            <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Client
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {contract.client}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Nilai Kontrak
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {formatCurrency(contract.value)}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Mulai
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {formatDate(contract.startDate)}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Berakhir
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {formatDate(contract.endDate)}
                </p>
              </div>
            </section>

            {/* Work */}
            <section className="rounded-2xl border border-gray-200 dark:border-white/5">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-white/5">
                <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                  Pekerjaan Terkait
                </h3>
              </div>

              <div className="p-4">
                <p className="text-sm font-semibold text-custom-gelap dark:text-white">
                  {contract.workName}
                </p>

                <p className="mt-1 text-[9px] text-gray-400">
                  {contract.workCode}
                </p>
              </div>
            </section>

            {/* Contract Timeline */}
            <section className="rounded-2xl border border-gray-200 dark:border-white/5">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-white/5">
                <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                  Periode Kontrak
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-5 p-4 md:grid-cols-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400">
                    <MdCalendarToday size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">
                      Tanggal Kontrak
                    </p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatDate(contract.contractDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-custom-merah/10 text-custom-merah dark:bg-custom-cerah/10 dark:text-custom-cerah">
                    <MdCalendarToday size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Mulai</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatDate(contract.startDate)}
                    </p>
                  </div>
                </div>

                <div className="col-span-2 flex items-center gap-3 md:col-span-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
                    <MdCalendarToday size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">
                      Berakhir
                    </p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatDate(contract.endDate)}
                    </p>

                    {contract.daysToExpiry !== null &&
                      contract.daysToExpiry >= 0 && (
                        <p className="mt-1 text-[8px] font-semibold text-amber-600 dark:text-amber-400">
                          {contract.daysToExpiry} hari lagi
                        </p>
                      )}
                  </div>
                </div>
              </div>
            </section>

            {/* Health */}
            <section className="rounded-2xl bg-[#F9F1F1] p-4 dark:bg-custom-merah/10">
              <p className="text-[8px] font-bold uppercase tracking-wider text-custom-merah dark:text-custom-cerah">
                Monitoring
              </p>

              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <p className="text-[8px] text-gray-400">Health</p>

                  <div className="mt-1 flex items-center gap-1.5">
                    {health.icon}

                    <span className="text-xs font-bold">
                      {contract.health.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-[8px] text-gray-400">Alasan</p>

                  <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                    {contract.reason || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-[8px] text-gray-400">Next Action</p>

                  <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                    {contract.nextAction || "-"}
                  </p>
                </div>
              </div>
            </section>

            {/* Invoice */}
            <section className="rounded-2xl border border-gray-200 dark:border-white/5">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <MdReceiptLong
                    size={17}
                    className="text-custom-merah dark:text-custom-cerah"
                  />

                  <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                    Invoice Terkait
                  </h3>
                </div>

                <span className="rounded-md bg-gray-100 px-2 py-1 text-[8px] font-bold text-gray-500 dark:bg-white/5 dark:text-gray-400">
                  {contract.invoice?.status || "PENDING"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3">
                <div>
                  <p className="text-[8px] uppercase text-gray-400">
                    Nomor Invoice
                  </p>

                  <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                    {contract.invoice?.number || "-"}
                  </p>
                </div>

                <div>
                  <p className="text-[8px] uppercase text-gray-400">
                    Nilai Invoice
                  </p>

                  <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                    {formatCurrency(contract.invoice?.value)}
                  </p>
                </div>

                <div>
                  <p className="text-[8px] uppercase text-gray-400">
                    Status Pembayaran
                  </p>

                  <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                    {contract.invoice?.paymentStatus || "-"}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-3 dark:border-white/5 dark:bg-white/[0.02]">
          <p className="text-[9px] text-gray-400">ID Kontrak: {contract.id}</p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-custom-merah px-4 py-2 text-[10px] font-bold text-white transition-all hover:bg-custom-merah-terang active:scale-95 dark:bg-custom-merah-terang"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContractDetailModal;
