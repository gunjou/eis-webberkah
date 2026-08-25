import React, { useEffect, useRef, useState } from "react";

import {
  MdDarkMode,
  MdLightMode,
  MdLogout,
  MdPerson,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdFullscreen,
  MdFullscreenExit,
} from "react-icons/md";

import { useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ isDark, setIsDark, isSidebarOpen, toggleSidebar }) => {
  const [profileOpen, setProfileOpen] = useState(false);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const profileRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  // ==========================================================
  // PAGE TITLE
  // ==========================================================

  const getPageTitle = () => {
    const pathname = location.pathname;

    if (pathname === "/" || pathname === "/dashboard") {
      return "Dashboard EIS";
    }

    if (pathname === "/pekerjaan" || pathname.startsWith("/pekerjaan/")) {
      return "Pekerjaan";
    }

    if (pathname === "/kontrak" || pathname.startsWith("/kontrak/")) {
      return "Kontrak";
    }

    if (pathname === "/invoice" || pathname.startsWith("/invoice/")) {
      return "Invoice";
    }

    if (pathname === "/pengaturan" || pathname.startsWith("/pengaturan/")) {
      return "Pengaturan";
    }

    return "Executive Information System";
  };

  const pageTitle = getPageTitle();

  // ==========================================================
  // CLOSE PROFILE WHEN CLICKING OUTSIDE
  // ==========================================================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ==========================================================
  // FULLSCREEN STATE
  // ==========================================================

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // ==========================================================
  // FULLSCREEN
  // ==========================================================

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  // ==========================================================
  // LOGOUT
  // ==========================================================

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="relative z-40 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 transition-colors duration-300 dark:border-white/10 dark:bg-custom-gelap md:px-6">
      {/* =====================================================
          LEFT
      ====================================================== */}

      <div className="flex min-w-0 items-center gap-2">
        {/* Sidebar Toggle */}

        <button
          type="button"
          onClick={toggleSidebar}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-custom-merah dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-custom-cerah"
          aria-label={isSidebarOpen ? "Tutup sidebar" : "Buka sidebar"}
          title={isSidebarOpen ? "Tutup sidebar" : "Buka sidebar"}
        >
          {isSidebarOpen ? (
            <MdKeyboardArrowLeft size={26} />
          ) : (
            <MdKeyboardArrowRight size={26} />
          )}
        </button>

        {/* Divider */}

        <div className="hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" />

        {/* Dynamic Page Title */}

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-custom-gelap dark:text-white">
            {pageTitle}
          </p>

          <p className="hidden text-[10px] text-gray-400 sm:block">WebBerkah</p>
        </div>
      </div>

      {/* =====================================================
          RIGHT
      ====================================================== */}

      <div className="flex items-center gap-1.5">
        {/* ==================================================
            FULLSCREEN
        =================================================== */}

        <button
          type="button"
          onClick={toggleFullscreen}
          className="rounded-xl p-2.5 text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-custom-merah dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-custom-cerah"
          aria-label={
            isFullscreen ? "Keluar dari fullscreen" : "Masuk fullscreen"
          }
          title={isFullscreen ? "Keluar dari fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? (
            <MdFullscreenExit size={21} />
          ) : (
            <MdFullscreen size={21} />
          )}
        </button>

        {/* ==================================================
            DARK MODE
        =================================================== */}

        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          className="rounded-xl p-2.5 text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-custom-merah dark:text-custom-cerah dark:hover:bg-white/5"
          aria-label={isDark ? "Gunakan light mode" : "Gunakan dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          {isDark ? <MdLightMode size={21} /> : <MdDarkMode size={21} />}
        </button>

        {/* Divider */}

        <div className="mx-1 hidden h-6 w-px bg-gray-200 dark:bg-white/10 sm:block" />

        {/* ==================================================
            PROFILE
        =================================================== */}

        <div className="relative ml-1" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-full p-1 pr-2 transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-custom-merah text-xs font-bold uppercase text-white dark:bg-custom-merah-terang">
              A
            </div>

            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold leading-none text-custom-gelap dark:text-white">
                Administrator
              </p>

              <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-gray-400">
                Management
              </p>
            </div>
          </button>

          {/* =================================================
              PROFILE DROPDOWN
          ================================================== */}

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-gray-100 bg-white py-2 shadow-xl dark:border-white/10 dark:bg-[#3A2D35]">
              <div className="border-b border-gray-100 px-4 py-3 dark:border-white/10">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-custom-merah-terang dark:text-custom-cerah">
                  Akun
                </p>

                <p className="mt-1 text-sm font-semibold text-custom-gelap dark:text-white">
                  Administrator
                </p>
              </div>

              <button
                type="button"
                className="flex w-full items-center gap-3 px-4 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5"
              >
                <MdPerson size={18} className="text-custom-cerah" />
                Profil Saya
              </button>

              <div className="my-1 border-t border-gray-100 dark:border-white/10" />

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                <MdLogout size={18} />
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
