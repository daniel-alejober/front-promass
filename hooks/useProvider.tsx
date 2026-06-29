"use client";
import { useContext } from "react";
import ProviderContext, {
  ProviderContextType,
} from "@/context/ProviderProvider";

const useProvider = () => {
  return useContext(ProviderContext) as ProviderContextType;
};

export default useProvider;
