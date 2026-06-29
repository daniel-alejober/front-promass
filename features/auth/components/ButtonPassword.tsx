"use client";

import { Dispatch, SetStateAction } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type ButtonPasswordProps = {
  setShowPassword: Dispatch<SetStateAction<boolean>>;
  showPassword: boolean;
};

const ButtonPassword = ({
  setShowPassword,
  showPassword,
}: ButtonPasswordProps) => {
  return (
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="ml-3 text-slate-400 hover:text-cyan-500"
    >
      {showPassword ? <FaEyeSlash /> : <FaEye />}
    </button>
  );
};

export default ButtonPassword;
