"use server";
import { cookies } from "next/headers";
import { HttpClient } from "@/lib/http";
import {
  AuthResponseSchema,
  SignInFormDataType,
  SignInSchema,
} from "../schema/authSchema";
import { TokenProvider } from "@/lib/http/providers/TokenProvider";

export const signInAction = async (data: SignInFormDataType) => {
  const validation = SignInSchema.safeParse(data);
  if (!validation.success) {
    return {
      data: null,
      message: "Error al validar los datos",
      status: 400,
    };
  }
  try {
    const rawResponse = await HttpClient.post("/auth/login", validation.data);
    const response = AuthResponseSchema.parse(rawResponse);
    await TokenProvider.setAccessToken(response.access_token);
    await TokenProvider.setRefreshToken(response.refresh_token);
    return {
      data: response,
      message: "Login",
      status: 200,
    };
  } catch (error: any) {
    return {
      data: null,
      message: error?.message || "Error en la aplicacion",
      status: error?.status || 500,
    };
  }
};

export async function deleteCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
}
