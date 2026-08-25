import React from "react";
import {
  MdErrorOutline,
  MdWarningAmber,
  MdWorkOutline,
  MdAssignment,
} from "react-icons/md";

const WorkSummary = ({ data }) => {
  const items = [
    {
      key: "total",
      label: "Total Pekerjaan",
      value: data.total,
      icon: <MdAssignment />,
      type: "default",
    },
    {
      key: "active",
      label: "Aktif",
      value: data.active,
      icon: <MdWorkOutline />,
      type: "default",
    },
    {
      key: "delayed",
      label: "Delayed",
      value: data.delayed,
      icon: <MdErrorOutline />,
      type: "danger",
    },
    {
      key: "atRisk",
      label: "At Risk",
      value: data.atRisk,
      icon: <MdWarningAmber />,
      type: "warning",
    },
  ];

  const getStyle = (type) => {
    if (type === "danger") {
      return {
        icon: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
        value: "text-red-600 dark:text-red-400",
      };
    }

    if (type === "warning") {
      return {
        icon: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
        value: "text-amber-600 dark:text-amber-400",
      };
    }

    return {
      icon: "bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah",
      value: "text-custom-gelap dark:text-white",
    };
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
              {React.cloneElement(item.icon, {
                size: 18,
              })}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[9px] font-bold uppercase tracking-[0.1em] text-gray-400">
                {item.label}
              </p>

              <p
                className={`mt-1 text-xl font-bold leading-none ${style.value}`}
              >
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WorkSummary;
