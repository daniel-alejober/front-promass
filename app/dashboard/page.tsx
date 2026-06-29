"use client";
import { useEffect } from "react";
import dynamic from "next/dynamic";

import useGlobal from "@/hooks/useGlobal";
import {
  deleteProviderAction,
  getProvidersAction,
} from "@/features/dashboard/actions/providers";
import { showAlert } from "@/utils/showAlert";
import { Provider } from "@/features/dashboard/schema/providerSchema";
import { formatDate } from "@/utils/formatDate";
import useProvider from "@/hooks/useProvider";
import ProviderForm from "@/features/dashboard/components/ProviderForm";
import BodyActions from "@/features/dashboard/components/BodyActions";
import BasicDialog from "@/components/BasicDialog";
import useFiltersGlobal from "@/hooks/useFilterGlobal";
import { isAdmin } from "@/lib/auth/auth";
const HeaderTable = dynamic(
  () => import("@/features/dashboard/components/HeaderTable"),
  {
    ssr: false,
  },
);
const Tabla = dynamic(() => import("@/components/Tabla"), {
  ssr: false,
});
import { ColumnProps } from "@/components/Tabla";

const DashBoardPage = () => {
  const {
    setProviders,
    providers,
    openModal,
    setOpenModal,
    provider,
    setProvider,
    openBasicModal,
    setOpenBasicModal,
  } = useProvider();
  const { setLoading, loading, toast } = useGlobal();
  const { filters, onGlobalFilterChange, globalFilterValue, clearFilters } =
    useFiltersGlobal();

  const fetchProviders = async () => {
    setLoading(true);
    const response = await getProvidersAction();
    if (response && response.data) setProviders(response.data);
    const tipo = response.data ? "success" : "error";
    setLoading(false);
    showAlert({
      toast,
      tipo,
      message: response.message,
      status: response.status,
    });
  };

  useEffect(() => {
    clearFilters();
    fetchProviders();
  }, []);

  const columns = (): ColumnProps[] => {
    const basecColumns: ColumnProps[] = [
      {
        field: "name",
        header: "Nombre",
        sortable: true,
      },
      {
        field: "rfc",
        header: "RFC",
        sortable: true,
      },
      {
        field: "email",
        header: "Correo electrónico",
        sortable: true,
      },
      {
        field: "phone",
        header: "Teléfono",
        sortable: true,
      },
      {
        field: "address",
        header: "Dirección",
        sortable: true,
      },
      {
        field: "status",
        header: "Estado",
        sortable: true,
      },
      {
        field: "createdAt",
        header: "Fecha de creación",
        sortable: true,
        body: (row: Provider) => <p>{formatDate(row.createdAt)}</p>,
      },
    ];

    if (isAdmin()) {
      basecColumns.push({
        field: "actions",
        header: "Acciones",
        body: BodyActions,
      });
    }

    return basecColumns;
  };

  const deleteProvider = async () => {
    setLoading(true);
    const response = await deleteProviderAction(provider?.id!);
    if (response.data) {
      setProviders((prev) => prev.filter((item) => item.id !== provider?.id!));
      setOpenBasicModal(false);
    }
    setLoading(false);
    const tipo = response.data ? "success" : "error";
    showAlert({
      toast,
      tipo,
      message: response.message,
      status: response.status,
    });
  };

  return (
    <>
      {openModal && (
        <ProviderForm
          openModal={openModal}
          setOpenModal={setOpenModal}
          setProviders={setProviders}
          provider={provider}
          setProvider={setProvider}
        />
      )}

      {openBasicModal && (
        <BasicDialog
          setVisible={setOpenBasicModal}
          visible={openBasicModal}
          title={`Eliminar proveedor: ${provider?.name}`}
          subtext="Esta acción no se puede deshacer. El usuario y todos sus datos asociados se eliminarán permanentemente ¿Esta seguro?"
          isConfirmed={deleteProvider}
          isCancel={() => setOpenBasicModal(false)}
        />
      )}

      <Tabla
        value={providers}
        loading={loading}
        dataColumn={columns()}
        rows={10}
        paginator
        header={() => (
          <HeaderTable
            setOpenModal={setOpenModal}
            globalFilterValue={globalFilterValue}
            onGlobalFilterChange={onGlobalFilterChange}
          />
        )}
        filterRow={false}
        filters={filters}
      />
    </>
  );
};

export default DashBoardPage;
