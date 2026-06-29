"use client";

import { useRouter } from "next/navigation";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { deleteCookie } from "@/features/auth/actions/signInAction";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await deleteCookie();
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <header className="w-full h-14 bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between px-6">
      <h1 className="font-semibold text-gray-800 dark:text-white">Dashboard</h1>

      <div className="flex items-center gap-3">
        <ThemeSwitcher className="" />
        <button
          onClick={handleLogout}
          className="text-sm px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition cursor-pointer"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}
