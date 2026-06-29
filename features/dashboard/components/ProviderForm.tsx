"use client";
import FormDialogContainer from "@/components/containers/FormDialog";
import CustomInput from "@/components/CustomInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React from "react";
import {
  ProviderFormDataType,
  ProviderFormSchema,
  Provider,
} from "../schema/providerSchema";
import useGlobal from "@/hooks/useGlobal";
import { createProviderAction, editProviderAction } from "../actions/providers";
import { showAlert } from "@/utils/showAlert";

type ProviderFormProps = {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  setProviders: React.Dispatch<React.SetStateAction<Provider[]>>;
  setProvider: React.Dispatch<React.SetStateAction<Provider | null>>;
  provider: Provider | null;
};

type ResponseRequest = {
  data: Provider | null;
  message: string;
  status: number;
};

const ProviderForm = ({
  openModal,
  setOpenModal,
  setProviders,
  setProvider,
  provider,
}: ProviderFormProps) => {
  const { toast, setLoading } = useGlobal();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProviderFormDataType>({
    resolver: zodResolver(ProviderFormSchema),
    mode: "all",
    defaultValues: {
      name: provider?.name ?? "",
      rfc: provider?.rfc ?? "",
      email: provider?.email ?? "",
      phone: provider?.phone ?? "",
      address: provider?.address ?? "",
    },
  });

  const closeModal = () => {
    setProvider(null);
    setOpenModal(false);
  };

  const onSubmit = async (data: ProviderFormDataType) => {
    setLoading(true);
    let response: ResponseRequest;

    if (provider) {
      response = await editProviderAction(data, provider.id);
    } else {
      response = await createProviderAction(data);
    }

    if (response.data) {
      const providerData = response.data;
      if (provider) {
        setProviders((prev) =>
          prev.map((item) =>
            item.id === providerData.id ? providerData : item,
          ),
        );
      } else setProviders((prev) => [providerData, ...prev]);
      closeModal();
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
    <FormDialogContainer
      showModal={openModal}
      setShowModal={setOpenModal}
      handleSubmit={handleSubmit(onSubmit)}
      titleForm={provider ? "Editar proveedor" : "Agregar proveedor"}
      closeModal={closeModal}
      showBtnSubmit
    >
      <CustomInput
        label="Nombre"
        id="name"
        type="text"
        placeholder="Nombre del proveedor"
        {...register("name")}
        error={errors.name?.message}
      />

      <CustomInput
        label="RFC"
        id="rfc"
        type="text"
        placeholder="RFC"
        {...register("rfc")}
        error={errors.rfc?.message}
      />

      <CustomInput
        label="Correo electrónico"
        id="email"
        type="email"
        placeholder="correo@empresa.com"
        {...register("email")}
        error={errors.email?.message}
      />

      <CustomInput
        label="Teléfono"
        id="phone"
        type="text"
        placeholder="5512345678"
        {...register("phone")}
        error={errors.phone?.message}
      />

      <CustomInput
        label="Dirección"
        id="address"
        type="text"
        placeholder="Dirección del proveedor"
        {...register("address")}
        error={errors.address?.message}
      />
    </FormDialogContainer>
  );
};

export default ProviderForm;
