import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  MdDashboard,
  MdWorkOutline,
  MdDescription,
  MdReceiptLong,
  MdExpandMore,
  MdChevronRight,
  MdSettings,
} from "react-icons/md";

import logo from "../assets/logo.png";
import logoWhite from "../assets/logo_white.png";

const Sidebar = ({ isOpen, isDark }) => {
  const location = useLocation();

  const [openSub, setOpenSub] = useState("");

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <MdDashboard />,
    },
    {
      name: "Pekerjaan",
      path: "/pekerjaan",
      icon: <MdWorkOutline />,
    },
    {
      name: "Kontrak",
      path: "/kontrak",
      icon: <MdDescription />,
    },
    {
      name: "Invoice",
      path: "/invoice",
      icon: <MdReceiptLong />,
    },
    // {
    //   name: "Pengaturan",
    //   icon: <MdSettings />,
    //   subMenu: [
    //     {
    //       name: "Profile",
    //       path: "/pengaturan/profile",
    //     },
    //   ],
    // },
  ];

  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }

    return (
      location.pathname === path || location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-white/5 dark:bg-custom-gelap ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* ==================================================
          LOGO
      =================================================== */}

      <div
        className={`flex h-16 shrink-0 items-center ${
          isOpen ? "px-4" : "justify-center px-0"
        }`}
      >
        <div
          className={`flex min-w-0 items-center ${
            isOpen ? "gap-3" : "justify-center"
          }`}
        >
          <div className="h-10 w-10 shrink-0">
            <img
              src={isDark ? logoWhite : logo}
              alt="Berkah Angsana Teknika"
              className="h-full w-full object-contain"
            />
          </div>

          {isOpen && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold uppercase tracking-tight text-custom-merah-terang dark:text-white">
                Berkah Angsana
              </p>

              <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-gray-400">
                EIS
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ==================================================
          NAVIGATION
      =================================================== */}

      <nav
        className={`min-h-0 flex-1 overflow-y-auto py-4 ${
          isOpen ? "px-3" : "px-2"
        }`}
      >
        <div className="space-y-1.5">
          {menuItems.map((item) => (
            <div key={item.name}>
              {item.subMenu ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSub(openSub === item.name ? "" : item.name)
                    }
                    className={`flex w-full items-center rounded-xl p-3 transition-colors ${
                      openSub === item.name
                        ? "bg-gray-50 text-custom-merah-terang dark:bg-white/5 dark:text-custom-cerah"
                        : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 text-xl">{item.icon}</span>

                      {isOpen && (
                        <span className="truncate text-sm font-semibold">
                          {item.name}
                        </span>
                      )}
                    </div>

                    {isOpen && (
                      <span className="ml-auto shrink-0">
                        {openSub === item.name ? (
                          <MdExpandMore />
                        ) : (
                          <MdChevronRight />
                        )}
                      </span>
                    )}
                  </button>

                  {isOpen && openSub === item.name && (
                    <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-100 pl-4 dark:border-white/5">
                      {item.subMenu.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className={`block rounded-lg p-2 text-xs transition-colors ${
                            isActive(sub.path)
                              ? "font-bold text-custom-merah-terang dark:text-custom-cerah"
                              : "text-gray-500 hover:text-custom-merah-terang dark:text-gray-400 dark:hover:text-white"
                          }`}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  title={!isOpen ? item.name : undefined}
                  className={`flex items-center rounded-xl p-3 transition-all ${
                    isOpen ? "gap-3" : "justify-center"
                  } ${
                    isActive(item.path)
                      ? "bg-custom-merah-terang text-white shadow-md dark:bg-custom-merah"
                      : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="shrink-0 text-xl">{item.icon}</span>

                  {isOpen && (
                    <span className="truncate text-sm font-semibold">
                      {item.name}
                    </span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* ==================================================
          FOOTER
      =================================================== */}

      <div className="shrink-0 border-t border-gray-100 p-3 dark:border-white/5">
        {isOpen ? (
          <div className="px-2 py-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.15em] text-gray-400">
              Executive Information System
            </p>

            <p className="mt-1 text-[8px] text-gray-400">
              © 2026 • Outlook Project
            </p>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="text-[9px] font-bold text-gray-400">EIS</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
