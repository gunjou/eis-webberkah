import React from "react";
import { MdFilterList, MdRefresh, MdSearch } from "react-icons/md";

const InvoiceFilters = ({ filters, onChange, onReset }) => {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah">
            <MdFilterList size={17} />
          </div>

          <div>
            <p className="text-xs font-semibold text-custom-gelap dark:text-white">
              Filter Invoice
            </p>

            <p className="text-[9px] text-gray-400">
              Gunakan filter untuk mempersempit daftar invoice.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] font-semibold text-gray-500 transition-colors hover:bg-gray-100 hover:text-custom-merah dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-custom-cerah"
        >
          <MdRefresh size={15} />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Search */}
        <div className="relative lg:col-span-2">
          <MdSearch
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Cari invoice, pekerjaan, client..."
            className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-3 text-xs text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:border-custom-merah focus:bg-white focus:ring-2 focus:ring-custom-cerah/20 dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:placeholder:text-gray-500 dark:focus:border-custom-cerah"
          />
        </div>

        {/* Payment Status */}
        <select
          value={filters.paymentStatus}
          onChange={(event) => onChange("paymentStatus", event.target.value)}
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-600 outline-none focus:border-custom-merah dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:focus:border-custom-cerah"
        >
          <option value="all">Semua Status</option>

          <option value="outstanding">Outstanding</option>

          <option value="BELUM_DIBAYAR">Belum Dibayar</option>

          <option value="SEBAGIAN_DIBAYAR">Sebagian Dibayar</option>

          <option value="LUNAS">Lunas</option>
        </select>

        {/* Health */}
        <select
          value={filters.health}
          onChange={(event) => onChange("health", event.target.value)}
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-600 outline-none focus:border-custom-merah dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:focus:border-custom-cerah"
        >
          <option value="all">Semua Health</option>
          <option value="healthy">Healthy</option>
          <option value="at-risk">At Risk</option>
          <option value="delayed">Delayed</option>
        </select>

        {/* Client */}
        <select
          value={filters.client}
          onChange={(event) => onChange("client", event.target.value)}
          className="h-10 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs font-medium text-gray-600 outline-none focus:border-custom-merah dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:focus:border-custom-cerah"
        >
          <option value="all">Semua Client</option>
          <option value="PT ABC">PT ABC</option>
          <option value="PT XYZ">PT XYZ</option>
          <option value="PT DEF">PT DEF</option>
          <option value="PT GHI">PT GHI</option>
          <option value="PT MNO">PT MNO</option>
          <option value="PT STU">PT STU</option>
        </select>
      </div>

      {/* Aging */}
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          {
            value: "all",
            label: "Semua Aging",
          },
          {
            value: "current",
            label: "Current",
          },
          {
            value: "1-30",
            label: "1–30 Hari",
          },
          {
            value: "31-60",
            label: "31–60 Hari",
          },
          {
            value: "61-90",
            label: "61–90 Hari",
          },
          {
            value: "90+",
            label: ">90 Hari",
          },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange("aging", item.value)}
            className={`rounded-lg border px-3 py-1.5 text-[9px] font-semibold transition-all ${
              filters.aging === item.value
                ? "border-custom-merah bg-custom-merah text-white dark:border-custom-cerah dark:bg-custom-cerah dark:text-custom-gelap"
                : "border-gray-200 bg-white text-gray-500 hover:border-custom-cerah hover:text-custom-merah dark:border-white/10 dark:bg-white/5 dark:text-gray-400 dark:hover:text-custom-cerah"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default InvoiceFilters;
