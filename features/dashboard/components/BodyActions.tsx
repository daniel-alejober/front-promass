"use client";

import { Provider } from "../schema/providerSchema";
import { Button } from "primereact/button";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import useProvider from "@/hooks/useProvider";
import { canDelete, canUpdate } from "@/lib/auth/permissions";

const BodyActions = (rowData: Provider) => {
  const { setProvider, setOpenModal, setOpenBasicModal } = useProvider();

  const getInfoProvider = (rowData: Provider) => {
    setProvider(rowData);
    setOpenModal(true);
  };

  const openDeleteModal = (rowData: Provider) => {
    setProvider(rowData);
    setOpenBasicModal(true);
  };

  return (
    <div className="flex items-center justify-center w-full gap-1">
      {canUpdate() && (
        <Button
          onClick={() => getInfoProvider(rowData)}
          tooltip="Editar"
          className="icon-button"
          tooltipOptions={{
            position: "bottom",
            showDelay: 300,
            hideDelay: 200,
          }}
        >
          <MdEdit
            size={18}
            className="m-1 text-blue-700 ml-2 dark:text-blue-300"
          />
        </Button>
      )}

      {canDelete() && (
        <Button
          tooltipOptions={{ position: "bottom" }}
          tooltip="Eliminar"
          className="icon-button"
          onClick={() => openDeleteModal(rowData)}
        >
          <MdDelete size={18} className="m-1 text-red-700 ml-2" />
        </Button>
      )}
    </div>
  );
};

export default BodyActions;
