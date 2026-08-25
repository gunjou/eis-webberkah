import React from "react";
import {
  MdAssignment,
  MdCalendarToday,
  MdClose,
  MdDescription,
  MdErrorOutline,
  MdPayments,
  MdPerson,
  MdReceiptLong,
  MdWarningAmber,
} from "react-icons/md";

const WorkDetailModal = ({ work, onClose }) => {
  if (!work) {
    return null;
  }

  const stageLabels = {
    PENAWARAN: "Penawaran",
    CONTRACT: "Kontrak",
    EXECUTION: "Pelaksanaan",
    COMPLETION: "Penyelesaian",
    INVOICE: "Invoice",
    PAYMENT: "Pembayaran",
    CLOSED: "Closed",
  };

  const stages = [
    "PENAWARAN",
    "CONTRACT",
    "EXECUTION",
    "COMPLETION",
    "INVOICE",
    "PAYMENT",
    "CLOSED",
  ];

  const currentStageIndex = stages.indexOf(work.stage);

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
      month: "long",
      year: "numeric",
    }).format(new Date(value));
  };

  const getHealthStyle = () => {
    switch (work.health) {
      case "DELAYED":
        return {
          wrapper:
            "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/10",
          icon: <MdErrorOutline size={15} />,
        };

      case "AT_RISK":
        return {
          wrapper:
            "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/10",
          icon: <MdWarningAmber size={15} />,
        };

      default:
        return {
          wrapper:
            "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/10",
          icon: <MdAssignment size={15} />,
        };
    }
  };

  const healthStyle = getHealthStyle();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#2C2129]">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="flex shrink-0 items-start justify-between border-b border-gray-100 px-5 py-4 dark:border-white/5 md:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-custom-merah/10 text-custom-merah dark:bg-custom-cerah/10 dark:text-custom-cerah">
              <MdAssignment size={21} />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-bold text-custom-gelap dark:text-white md:text-lg">
                  {work.name}
                </h2>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[8px] font-bold ${healthStyle.wrapper}`}
                >
                  {healthStyle.icon}
                  {work.health.replace("_", " ")}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {work.client}
                </span>

                <span className="text-gray-300 dark:text-gray-600">•</span>

                <span className="text-[10px] text-gray-500 dark:text-gray-400">
                  {work.code}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 transition-colors hover:bg-gray-100 hover:text-custom-gelap dark:hover:bg-white/5 dark:hover:text-white"
          >
            <MdClose size={21} />
          </button>
        </div>

        {/* =====================================================
            BODY
        ====================================================== */}

        <div className="overflow-y-auto p-5 md:p-6">
          <div className="space-y-5">
            {/* ==================================================
                BASIC INFORMATION
            =================================================== */}

            <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Client
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {work.client}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Jenis
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {work.workType === "MAINTENANCE" ? "Maintenance" : "Tender"}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Nilai
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {formatCurrency(work.value)}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                  Target
                </p>

                <p className="mt-1.5 text-xs font-semibold text-custom-gelap dark:text-white">
                  {formatDate(work.deadline)}
                </p>
              </div>
            </section>

            {/* ==================================================
                LIFECYCLE
            =================================================== */}

            <section className="rounded-2xl border border-gray-200 dark:border-white/5">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-white/5">
                <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                  Progress Pekerjaan
                </h3>
              </div>

              <div className="p-4">
                <div className="hidden items-start md:flex">
                  {stages.map((stage, index) => {
                    const completed = index <= currentStageIndex;
                    const current = index === currentStageIndex;

                    return (
                      <div
                        key={stage}
                        className="relative flex flex-1 flex-col items-center"
                      >
                        {index < stages.length - 1 && (
                          <div
                            className={`absolute left-1/2 top-3 h-0.5 w-full ${
                              index < currentStageIndex
                                ? "bg-custom-merah dark:bg-custom-cerah"
                                : "bg-gray-200 dark:bg-white/10"
                            }`}
                          />
                        )}

                        <div
                          className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                            completed
                              ? "border-custom-merah bg-custom-merah text-white dark:border-custom-cerah dark:bg-custom-cerah dark:text-custom-gelap"
                              : "border-gray-200 bg-white text-gray-300 dark:border-white/10 dark:bg-[#30262D]"
                          } ${
                            current
                              ? "ring-4 ring-custom-merah/10 dark:ring-custom-cerah/10"
                              : ""
                          }`}
                        >
                          {completed && (
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          )}
                        </div>

                        <p
                          className={`mt-2 text-center text-[8px] font-semibold ${
                            current
                              ? "text-custom-merah dark:text-custom-cerah"
                              : completed
                                ? "text-gray-600 dark:text-gray-300"
                                : "text-gray-400"
                          }`}
                        >
                          {stageLabels[stage]}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile */}
                <div className="space-y-2 md:hidden">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase text-gray-400">
                      Tahapan Saat Ini
                    </span>

                    <span className="text-xs font-bold text-custom-merah dark:text-custom-cerah">
                      {stageLabels[work.stage]}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Progress
                    </span>

                    <span className="text-xs font-bold text-custom-merah dark:text-custom-cerah">
                      {work.progress}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-custom-merah transition-all dark:bg-custom-cerah"
                      style={{
                        width: `${work.progress}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ==================================================
                MONITORING
            =================================================== */}

            <section>
              <div className="mb-3">
                <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                  Monitoring
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-2xl bg-red-50 p-4 dark:bg-red-500/10">
                  <p className="text-[8px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400">
                    Health
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    {healthStyle.icon}

                    <span className="text-xs font-bold">
                      {work.health.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
                  <p className="text-[8px] font-bold uppercase tracking-wider text-gray-400">
                    Alasan
                  </p>

                  <p className="mt-2 text-xs font-semibold text-custom-gelap dark:text-white">
                    {work.reason}
                  </p>

                  <p className="mt-1 text-[9px] text-red-500 dark:text-red-400">
                    {work.days} hari
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F9F1F1] p-4 dark:bg-custom-merah/10">
                  <p className="text-[8px] font-bold uppercase tracking-wider text-custom-merah dark:text-custom-cerah">
                    Next Action
                  </p>

                  <p className="mt-2 text-xs font-semibold text-custom-gelap dark:text-white">
                    {work.nextAction}
                  </p>
                </div>
              </div>
            </section>

            {/* ==================================================
                CONTRACT + INVOICE
            =================================================== */}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Contract */}
              <section className="rounded-2xl border border-gray-200 dark:border-white/5">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <MdDescription
                      size={17}
                      className="text-custom-merah dark:text-custom-cerah"
                    />

                    <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                      Kontrak
                    </h3>
                  </div>

                  <span className="rounded-md bg-amber-50 px-2 py-1 text-[8px] font-bold text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    {work.contract?.status || "PENDING"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Nomor</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {work.contract?.number || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Nilai</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatCurrency(work.contract?.value)}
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
                      Invoice
                    </h3>
                  </div>

                  <span className="rounded-md bg-amber-50 px-2 py-1 text-[8px] font-bold text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                    {work.invoice?.status || "PENDING"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 p-4">
                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Nomor</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {work.invoice?.number || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Nilai</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatCurrency(work.invoice?.value)}
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* ==================================================
                SCHEDULE
            =================================================== */}

            <section className="rounded-2xl border border-gray-200 dark:border-white/5">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-white/5">
                <h3 className="text-xs font-semibold text-custom-gelap dark:text-white">
                  Jadwal Pekerjaan
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400">
                    <MdCalendarToday size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Mulai</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatDate(work.startDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
                    <MdCalendarToday size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Target</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatDate(work.deadline)}
                    </p>
                  </div>
                </div>

                <div className="col-span-2 flex items-center gap-3 md:col-span-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah">
                    <MdPayments size={15} />
                  </div>

                  <div>
                    <p className="text-[8px] uppercase text-gray-400">Nilai</p>

                    <p className="mt-1 text-xs font-semibold text-custom-gelap dark:text-white">
                      {formatCurrency(work.value)}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="flex shrink-0 items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-3 dark:border-white/5 dark:bg-white/[0.02]">
          <p className="text-[9px] text-gray-400">ID Pekerjaan: {work.id}</p>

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

export default WorkDetailModal;
