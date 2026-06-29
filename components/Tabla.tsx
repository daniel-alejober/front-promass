"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { JSX, useEffect, useRef, useState } from "react";
import { DataTable, DataTableFilterMeta } from "primereact/datatable";
import { DataTable as DataTableType } from "primereact/datatable";
import { Column, ColumnSortEvent } from "primereact/column";

export type GenericObject = {
  [k: string]: any;
};

export type ColumnProps = {
  field?: string;
  header?: string | React.JSX.Element;
  body?: (rowData: any) => JSX.Element | undefined;
  sortable?: boolean;
  sortFunction?: (e: ColumnSortEvent) => any[];
  filter?: boolean;
  filterPlaceHolder?: string;
  filterMatchMode?: "startsWith" | "contains" | "endsWith";
  filterElement?: JSX.Element | undefined;
  styles?: string;
};

type TablaProps = {
  value: GenericObject[];
  loading: boolean;
  dataColumn: ColumnProps[];
  rows: number;
  header?: (visibleRows: GenericObject[]) => JSX.Element | undefined;
  paginator?: boolean;
  filters?: DataTableFilterMeta;
  filterRow?: boolean;
  globalFilterFields?: string[] | [];
  footer?: boolean;
  checkpoint?: number;
};
const Tabla = ({
  value,
  loading,
  dataColumn,
  rows,
  header,
  footer,
  paginator,
  filters,
  filterRow,
  globalFilterFields,
  checkpoint,
}: TablaProps) => {
  const [visibleRows, setVisibleRows] = useState<GenericObject[]>([]);
  const dt = useRef<DataTableType<any[]>>(null);
  useEffect(() => {
    setVisibleRows([...value]);
    const resetTable = () => {
      dt.current?.reset();
    };
    resetTable();
  }, [value]);
  const page = Math.trunc(checkpoint! / 10);

  return (
    <DataTable
      onValueChange={(filteredData) => setVisibleRows(filteredData)}
      ref={dt}
      value={value}
      tableStyle={{ minWidth: "30vb", maxWidth: "auto" }}
      paginator={paginator}
      rows={rows}
      paginatorClassName="w-full bg-white border-t [&_.p-paginator-icon]:text-blue-500 [&_.p-disabled_.p-paginator-icon]:text-gray-400 [&_.p-paginator-icon]:hover:text-blue-700 [&_.p-paginator-icon]:transition-colors [&_.p-paginator-icon]:text-2xl [&_.p-paginator-icon]:dark:hover:text-[#e8eddf] dark:[&_.p-paginator-icon]:text-[#93a18f]"
      stripedRows
      showGridlines
      removableSort
      first={checkpoint ? (checkpoint === -1 ? 0 : page * 10) : 0}
      loading={loading}
      filters={filters}
      globalFilterFields={globalFilterFields}
      filterDisplay={filterRow ? "row" : undefined}
      header={header ? header(visibleRows) : ""}
      footer={
        footer ? (
          visibleRows.length > 0 ? (
            <p className="text-xs 2xl:text-sm text-slate-700 dark:text-slate-50!">
              {visibleRows.length}{" "}
              {visibleRows.length > 1 ? "Registros" : "Registro"}
            </p>
          ) : null
        ) : (
          false
        )
      }
      emptyMessage={<div></div>}
    >
      {dataColumn.map((column, index) => {
        return (
          <Column
            key={index}
            field={column.field}
            header={column.header}
            body={column.body}
            filter={column.filter}
            filterField={column.field}
            filterPlaceholder={column.filterPlaceHolder || ""}
            filterElement={column.filterElement}
            filterMatchMode="contains"
            sortable={column.sortable}
            sortFunction={column.sortFunction}
            headerClassName="!bg-slate-100 !py-1 !bg-slate-100 !text-slate-700 dark:!bg-[#1f2731] dark:!text-gray-100  font-lato text-xs lg:text-xs 2xl:text-sm !text-slate-700 dark:!bg-[#1f2731] dark:!text-gray-100  font-lato text-xs lg:text-[11.1px] "
            className={
              "border font-lato  text-xs 2xl:text-base border-l-gray-700 dark:text-slate-50  "
            }
            style={column.styles ? { padding: 8, margin: 0 } : {}}
          />
        );
      })}
    </DataTable>
  );
};
export default Tabla;
