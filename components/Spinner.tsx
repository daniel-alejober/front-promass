"use client";
import { ProgressSpinner } from "primereact/progressspinner";

const Spinner = () => {
  return (
    <div className="fixed inset-0 z-100000000 bg-opacity-20 backdrop-blur-sm  flex items-center justify-center">
      <div className="p-8 flex flex-col items-center w-75 overflow-hidden relative">
        <ProgressSpinner color="#155dfc" strokeWidth="5" />
      </div>
    </div>
  );
};

export default Spinner;
