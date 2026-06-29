"use client";
import { useContext } from "react";
import FiltersContext, { FiltersContextType } from "@/context/GlobalFilters";

const useFiltersGlobal = () => {
  return useContext(FiltersContext) as FiltersContextType;
};

export default useFiltersGlobal;
