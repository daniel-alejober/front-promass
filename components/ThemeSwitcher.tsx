"use client";

import useGlobal from "@/hooks/useGlobal";
import { Button } from "primereact/button";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeSwitcher = ({ className }: { className: string }) => {
  const { setModoObscuro, modoObscuro } = useGlobal();

  const onThemeToggler = () => {
    setModoObscuro(!modoObscuro);
    const root = document.getElementsByTagName("html")[0];
    root.classList.toggle("dark");
  };

  return (
    <div className={className}>
      <Button
        unstyled
        type="button"
        onClick={onThemeToggler}
        className="flex h-11 w-11 items-center justify-center rounded-full border
        border-slate-300 bg-white hover:bg-slate-100
        dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 cursor-pointer"
      >
        <FaSun className="hidden dark:block text-yellow-400" />
        <FaMoon className="block dark:hidden text-slate-700 dark:text-slate-200" />
      </Button>
    </div>
  );
};

export default ThemeSwitcher;
