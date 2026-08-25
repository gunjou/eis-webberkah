import React from "react";
import {
  MdCheckCircleOutline,
  MdDescription,
  MdPayments,
  MdReceiptLong,
  MdUpdate,
} from "react-icons/md";

const ActivityList = ({ data = [] }) => {
  const getIcon = (type) => {
    switch (type) {
      case "PAYMENT_RECEIVED":
        return <MdPayments />;

      case "INVOICE_CREATED":
        return <MdReceiptLong />;

      case "CONTRACT_CREATED":
        return <MdDescription />;

      case "WORK_COMPLETED":
        return <MdCheckCircleOutline />;

      default:
        return <MdUpdate />;
    }
  };

  return (
    <div className="rounded-[28px] border border-gray-200 bg-white shadow-sm dark:border-white/5 dark:bg-[#30262D]">
      <div className="border-b border-gray-100 px-5 py-4 dark:border-white/5">
        <h2 className="text-sm font-semibold text-custom-gelap dark:text-white">
          Aktivitas Terbaru
        </h2>

        <p className="mt-1 text-[10px] text-gray-400">
          Perubahan penting yang terjadi pada sistem.
        </p>
      </div>

      {data.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <p className="text-xs text-gray-400">Belum ada aktivitas terbaru.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-white/5">
          {data.map((item) => (
            <div key={item.id} className="flex items-start gap-3 px-5 py-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F9F1F1] text-custom-merah dark:bg-custom-merah/20 dark:text-custom-cerah">
                {getIcon(item.type)}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-custom-gelap dark:text-white">
                  {item.title}
                </p>

                <p className="mt-0.5 text-[10px] text-gray-400">
                  {item.description}
                </p>

                <p className="mt-1 text-[9px] text-gray-400">
                  {item.createdAt}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityList;
