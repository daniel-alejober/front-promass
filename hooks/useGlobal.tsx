"use client";
import { useContext } from "react";
import GlobalContext, { GlobalContextType } from "@/context/GlobalProvider";

const useGlobal = () => {
  return useContext(GlobalContext) as GlobalContextType;
};

export default useGlobal;
