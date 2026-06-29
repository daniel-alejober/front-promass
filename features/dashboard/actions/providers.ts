"use server";

import { HttpClient } from "@/lib/http";
import {
  Provider,
  ProviderFormDataType,
  ProviderSchema,
  ProvidersSchema,
} from "../schema/providerSchema";

export async function getProvidersAction() {
  try {
    const rawResponse = await HttpClient.get<Provider[]>("/providers");
    const response = ProvidersSchema.parse(rawResponse);
    return {
      data: response,
      message: "Proveedores obtenidos correctamente",
      status: 200,
    };
  } catch (error: any) {
    return {
      data: null,
      message: error?.message || "Error al obtener proveedores",
      status: error?.status || 500,
    };
  }
}

export async function createProviderAction(dataProvider: ProviderFormDataType) {
  try {
    const rawResponse = await HttpClient.post("/providers", dataProvider);
    const response = ProviderSchema.parse(rawResponse);
    return {
      data: response,
      message: "Proveedores obtenidos correctamente",
      status: 200,
    };
  } catch (error: any) {
    return {
      data: null,
      message: error?.message || "Error al obtener proveedores",
      status: error?.status || 500,
    };
  }
}

export async function editProviderAction(
  dataProvider: ProviderFormDataType,
  idProvider: string,
) {
  try {
    const rawResponse = await HttpClient.put(
      `/providers/${idProvider}`,
      dataProvider,
    );
    const response = ProviderSchema.parse(rawResponse);
    return {
      data: response,
      message: "Proveedor actualiazdo correctamente",
      status: 200,
    };
  } catch (error: any) {
    return {
      data: null,
      message: error?.message || "Error al obtener proveedores",
      status: error?.status || 500,
    };
  }
}

export async function deleteProviderAction(idProvider: string) {
  try {
    await HttpClient.delete(`/providers/${idProvider}`);
    return {
      data: true,
      message: "Proveedor eliminado correctamente",
      status: 200,
    };
  } catch (error: any) {
    return {
      data: null,
      message: error?.message || "Error al obtener proveedores",
      status: error?.status || 500,
    };
  }
}
