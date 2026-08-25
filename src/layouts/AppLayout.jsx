import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    const root = document.documentElement;

    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="h-screen overflow-hidden bg-gray-100 font-poppins text-custom-gelap transition-colors duration-300 dark:bg-[#211A1F] dark:text-white">
      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <Sidebar isOpen={isSidebarOpen} isDark={isDark} />

      {/* =====================================================
          MAIN APPLICATION AREA

          Margin kiri mengikuti ukuran Sidebar.
      ====================================================== */}

      <div
        className={`flex h-full min-w-0 flex-col transition-all duration-300 ${
          isSidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        {/* ===================================================
            NAVBAR
        ==================================================== */}

        <Navbar
          isDark={isDark}
          setIsDark={setIsDark}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />

        {/* ===================================================
            ONLY THIS AREA SCROLLS
        ==================================================== */}

        <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 transition-colors duration-300 dark:bg-[#231B21] md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
