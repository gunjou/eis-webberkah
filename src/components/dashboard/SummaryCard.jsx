import React from "react";
import { MdArrowForward } from "react-icons/md";

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon,
  type = "default",
  onClick,
}) => {
  const styles = {
    default: {
      icon: "bg-custom-merah/10 text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah",
      accent: "text-custom-merah dark:text-custom-cerah",
      arrow: "group-hover:text-custom-merah dark:group-hover:text-custom-cerah",
      dot: "bg-custom-merah dark:bg-custom-cerah",
      line: "bg-custom-merah dark:bg-custom-cerah",
      glow: "group-hover:bg-custom-merah/5 dark:group-hover:bg-custom-cerah/5",
      hover: "hover:border-custom-cerah/40 dark:hover:border-custom-cerah/25",
    },

    success: {
      icon: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
      accent: "text-emerald-600 dark:text-emerald-400",
      arrow: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
      dot: "bg-emerald-500 dark:bg-emerald-400",
      line: "bg-emerald-500 dark:bg-emerald-400",
      glow: "group-hover:bg-emerald-500/5 dark:group-hover:bg-emerald-400/5",
      hover: "hover:border-emerald-200 dark:hover:border-emerald-500/20",
    },

    warning: {
      icon: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
      accent: "text-amber-600 dark:text-amber-400",
      arrow: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
      dot: "bg-amber-500 dark:bg-amber-400",
      line: "bg-amber-500 dark:bg-amber-400",
      glow: "group-hover:bg-amber-500/5 dark:group-hover:bg-amber-400/5",
      hover: "hover:border-amber-200 dark:hover:border-amber-500/20",
    },

    danger: {
      icon: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
      accent: "text-red-600 dark:text-red-400",
      arrow: "group-hover:text-red-600 dark:group-hover:text-red-400",
      dot: "bg-red-500 dark:bg-red-400",
      line: "bg-red-500 dark:bg-red-400",
      glow: "group-hover:bg-red-500/5 dark:group-hover:bg-red-400/5",
      hover: "hover:border-red-200 dark:hover:border-red-500/20",
    },
  };

  const style = styles[type] || styles.default;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-custom-cerah/30 dark:border-white/5 dark:bg-[#30262D] ${style.hover}`}
    >
      {/* =====================================================
          SOFT HOVER GLOW
      ====================================================== */}

      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${style.glow}`}
      />

      {/* =====================================================
          ROW 1 — TITLE + ARROW
      ====================================================== */}

      <div className="relative flex items-center justify-between gap-2">
        <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-gray-400">
          {title}
        </p>

        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 dark:bg-white/[0.03] dark:text-gray-600 ${style.arrow}`}
        >
          <MdArrowForward size={17} />
        </div>
      </div>

      {/* =====================================================
          ROW 2 — ICON + VALUE
      ====================================================== */}

      <div className="relative mt-2.5 flex items-center gap-2.5">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${style.icon}`}
        >
          {icon}
        </div>

        <p className="text-xl font-bold leading-none tracking-tight text-custom-gelap dark:text-white">
          {value}
        </p>
      </div>

      {/* =====================================================
          ROW 3 — SUBTITLE
      ====================================================== */}

      {subtitle && (
        <div className="relative mt-2 flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />

          <p
            className={`text-[9px] font-semibold leading-tight ${style.accent}`}
          >
            {subtitle}
          </p>
        </div>
      )}

      {/* =====================================================
          BOTTOM ACCENT
      ====================================================== */}

      <div
        className={`absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-300 group-hover:w-full ${style.line}`}
      />
    </button>
  );
};

export default SummaryCard;
