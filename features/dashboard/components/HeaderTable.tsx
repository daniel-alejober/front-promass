"use client";
import { Button } from "primereact/button";
import { BsSearch } from "react-icons/bs";
import { IoMdAddCircleOutline } from "react-icons/io";
import { IconField } from "primereact/iconfield";
import { InputText } from "primereact/inputtext";
import { canCreate } from "@/lib/auth/permissions";

type HeaderTableProps = {
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  globalFilterValue: string;
  onGlobalFilterChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const HeaderTable = ({
  setOpenModal,
  globalFilterValue,
  onGlobalFilterChange,
}: HeaderTableProps) => {
  return (
    <div className="flex justify-between items-center mb-3">
      <h2 className="text-lg font-semibold dark:text-white">Proveedores</h2>
      <div className="flex flex-col sm:flex-row items-center gap-2 sm:ml-2">
        <div className="flex items-center gap-1">
          <p className="font-semibold text-sm text-slate-700 dark:text-slate-50!">
            Filtros
          </p>
          <BsSearch
            size={17}
            className="m-1 text-slate-700 ml-2 dark:text-slate-50!"
          />
        </div>
        <IconField>
          <InputText
            value={globalFilterValue}
            onChange={onGlobalFilterChange}
            placeholder="Filtro Global"
            className={`border text-sm text-center px-2 py-1 outline -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-gray-400 border-gray-300 rounded-lg h-8`}
            maxLength={20}
          />
        </IconField>
      </div>

      {canCreate() && (
        <Button
          type="button"
          icon={<IoMdAddCircleOutline size={24} style={{ marginRight: 5 }} />}
          onClick={() => setOpenModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Nuevo Proveedor
        </Button>
      )}
    </div>
  );
};

export default HeaderTable;
