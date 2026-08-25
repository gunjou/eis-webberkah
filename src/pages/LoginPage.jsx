import React, { useState } from "react";
import {
  MdOutlineAccountCircle,
  MdOutlineVisibility,
  MdOutlineVisibilityOff,
} from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";

import logo from "../assets/logo_large.png";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Sementara hanya untuk UI.
    // API authentication akan ditambahkan setelah desain selesai.
    console.log({
      username,
      password,
    });
  };

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-gradient-to-br from-custom-merah via-custom-gelap to-black px-4 font-poppins">
      {/* Decorative background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-custom-merah-terang/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-custom-cerah/20 blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-sm rounded-[40px] border border-white/20 bg-white/95 p-8 shadow-2xl backdrop-blur-sm md:p-10">
        {/* Logo */}
        <div className="mb-4 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-custom-cerah/40 blur-2xl" />

            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-white p-3 shadow-xl">
              <img
                src={logo}
                alt="PT. Berkah Angsana Teknika"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="mb-8 mt-4 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-custom-gelap">
            Selamat Datang
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Executive Information System
          </p>

          <p className="mt-1 text-xs text-gray-400">
            PT. Berkah Angsana Teknika
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 transition-colors group-focus-within:text-custom-merah">
              <MdOutlineAccountCircle className="h-5 w-5" />
            </span>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="block w-full rounded-2xl border border-gray-200 bg-gray-50 p-3.5 pl-11 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-custom-merah focus:bg-white focus:ring-2 focus:ring-custom-cerah/50"
            />
          </div>

          {/* Password */}
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 transition-colors group-focus-within:text-custom-merah">
              <RiLockPasswordLine className="h-5 w-5" />
            </span>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full rounded-2xl border border-gray-200 bg-gray-50 p-3.5 pl-11 pr-11 text-sm text-gray-900 outline-none transition-all placeholder:text-gray-400 focus:border-custom-merah focus:bg-white focus:ring-2 focus:ring-custom-cerah/50"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition-colors hover:text-custom-gelap"
              aria-label={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
            >
              {showPassword ? (
                <MdOutlineVisibilityOff className="h-5 w-5" />
              ) : (
                <MdOutlineVisibility className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-2xl bg-gradient-to-r from-custom-merah to-custom-gelap px-5 py-4 text-center text-sm font-bold text-white shadow-lg transition-all duration-300 hover:from-custom-gelap hover:to-custom-merah focus:outline-none focus:ring-4 focus:ring-custom-cerah/50 active:scale-[0.98]"
          >
            LOG IN SYSTEM
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[2px] text-gray-400">
            WebBerkah EIS
          </p>

          <p className="mt-1 text-[10px] text-gray-400">
            © 2026 • Outlook Project
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
