import { AxiosResponse } from "axios";
import { axiosInstance } from "./axios";
import { CustomAxiosRequestConfig } from "./types";
import "./interceptors";

class HttpClient {
  async get<T>(url: string, config?: CustomAxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.get(url, config);
    return response.data;
  }

  async post<T>(
    url: string,
    body?: unknown,
    config?: CustomAxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> = await axiosInstance.post(
      url,
      body,
      config,
    );
    return response.data;
  }

  async put<T>(
    url: string,
    body?: unknown,
    config?: CustomAxiosRequestConfig,
  ): Promise<T> {
    const response = await axiosInstance.put<T>(url, body, config);
    return response.data;
  }

  async patch<T>(
    url: string,
    body?: unknown,
    config?: CustomAxiosRequestConfig,
  ): Promise<T> {
    const response = await axiosInstance.patch<T>(url, body, config);
    return response.data;
  }

  async delete<T>(url: string, config?: CustomAxiosRequestConfig): Promise<T> {
    const response = await axiosInstance.delete<T>(url, config);
    return response.data;
  }
}

export default new HttpClient();
