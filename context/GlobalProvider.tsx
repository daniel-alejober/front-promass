"use client";
import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useRef,
  useState,
} from "react";
import { Toast } from "primereact/toast";

export type GlobalContextType = {
  modoObscuro: boolean;
  setModoObscuro: React.Dispatch<React.SetStateAction<boolean>>;
  toast: React.RefObject<Toast | null>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
};

const GlobalContext = createContext<GlobalContextType | null>(null);

const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  const toast = useRef<Toast>(null);
  const [modoObscuro, setModoObscuro] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <GlobalContext.Provider
      value={{ toast, modoObscuro, loading, setModoObscuro, setLoading }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export { GlobalProvider };
export default GlobalContext;
