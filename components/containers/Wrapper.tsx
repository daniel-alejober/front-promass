"use client";

import { Toast } from "primereact/toast";
import useGlobal from "@/hooks/useGlobal";
import Spinner from "../Spinner";

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const { toast, loading } = useGlobal();

  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-linear-to-br from-slate-100 to-slate-200 text-slate-900 dark:from-[#070b14] dark:to-[#0b1220] dark:text-white">
      {loading && <Spinner />}
      <Toast
        ref={toast}
        position="bottom-right"
        className="z-100000000000"
      />{" "}
      {children}{" "}
    </div>
  );
};

export default Wrapper;
