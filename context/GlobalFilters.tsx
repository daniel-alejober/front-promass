"use client";

import { FilterMatchMode } from "primereact/api";
import { DataTableFilterMeta } from "primereact/datatable";
import React, { createContext, useState } from "react";

export type FiltersContextType = {
  defaultFilters: DataTableFilterMeta;
  globalFilterValue: string;
  setGlobalFilterValue: React.Dispatch<React.SetStateAction<string>>;
  filters: DataTableFilterMeta;
  setFilters: React.Dispatch<React.SetStateAction<DataTableFilterMeta>>;
  onGlobalFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  clearFilters: () => void;
};

const FiltersContext = createContext<FiltersContextType | null>(null);

const FiltersProvider = ({ children }: { children: React.ReactNode }) => {
  const defaultFilters: DataTableFilterMeta = {
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  };
  const [globalFilterValue, setGlobalFilterValue] = useState<string>("");
  const [filters, setFilters] = useState<DataTableFilterMeta>(defaultFilters);

  const clearFilters = () => {
    setGlobalFilterValue("");
    setFilters(defaultFilters);
  };

  const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const _filters = { ...filters };

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    _filters["global"].value = value;

    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  return (
    <FiltersContext.Provider
      value={{
        defaultFilters,
        globalFilterValue,
        setGlobalFilterValue,
        filters,
        setFilters,
        onGlobalFilterChange,
        clearFilters,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
};

export { FiltersProvider };
export default FiltersContext;
