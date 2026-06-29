"use client";
import { forwardRef, InputHTMLAttributes, JSX } from "react";
import { IconType } from "react-icons";

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  Icon?: IconType;
  Component?: () => JSX.Element | JSX.Element;
};

const CustomInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      Icon,
      Component,
      id,
      placeholder,
      type,
      label,
      className,
      error,
      ...props
    },
    ref,
  ) => {
    return (
      <div className="my-2">
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-medium dark:text-white"
        >
          {label}
        </label>
        <div
          className={`flex items-center rounded-xl border px-4 py-3 ${error ? "border-red-500" : "border-slate-300"} bg-whitedark:border-zinc-700 dark:bg-zinc-800`}
        >
          {Icon && <Icon className="mr-3 text-slate-400" />}
          <input
            ref={ref}
            type={type}
            id={id}
            placeholder={placeholder}
            className={`w-full bg-transparent outline-none dark:text-white ${className ?? ""}`}
            {...props}
          />
          {Component && <Component />}
        </div>

        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>
    );
  },
);

export default CustomInput;
