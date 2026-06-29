import { AxiosRequestConfig } from "axios";

export interface RequestMetadata {
  uid: string;
  startTime: number;
}

export interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  metadata?: RequestMetadata;
}
