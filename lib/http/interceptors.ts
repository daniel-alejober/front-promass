import { axiosInstance } from "./axios";
import { TokenProvider } from "./providers/TokenProvider";
import { HttpLogger } from "./logger/Logger";
import { ApiError } from "./errors/ApiError";
import { refreshTokenRequest } from "./authRefresh";
import { RefreshControl } from "./refreshControl";

declare module "axios" {
  export interface AxiosRequestConfig {
    metadata?: {
      uid: string;
      startTime: number;
    };
    _retry?: boolean;
  }
}

axiosInstance.interceptors.request.use(async (config) => {
  const uid = crypto.randomUUID();

  config.metadata = {
    uid,
    startTime: performance.now(),
  };

  config.headers = config.headers || {};
  config.headers["x-request-id"] = uid;

  const token = await TokenProvider.getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  void HttpLogger.info({
    uid,
    level: "INFO",
    endpoint: config.url ?? "",
    method: config.method?.toUpperCase() ?? "GET",
    message: "Inicio de petición",
    request: config.data,
  });

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => {
    const meta = response.config.metadata;
    const duration = meta ? Math.round(performance.now() - meta.startTime) : 0;
    void HttpLogger.info({
      uid: meta?.uid ?? "",
      level: "INFO",
      endpoint: response.config.url ?? "",
      method: response.config.method?.toUpperCase() ?? "",
      message: "Petición exitosa",
      status: response.status,
      duration,
      response: response.data,
    });
    return response;
  },

  async (error) => {
    const originalRequest = error.config;
    const meta = originalRequest?.metadata;
    const duration = meta ? Math.round(performance.now() - meta.startTime) : 0;

    void HttpLogger.error({
      uid: meta?.uid ?? "",
      level: "ERROR",
      endpoint: originalRequest?.url ?? "",
      method: originalRequest?.method?.toUpperCase() ?? "",
      message: error.response?.data?.message ?? "Error desconocido",
      status: error.response?.status,
      duration,
      request: originalRequest?.data,
      response: error.response?.data,
      error: error.toJSON?.(),
    });

    const is401 = error.response?.status === 401;

    if (is401) {
      try {
        await TokenProvider.clear();
        if (typeof window !== "undefined") {
          localStorage.removeItem("user");

          alert("Tu sesión expiró. Vuelve a iniciar sesión.");

          window.location.href = "/";
        }
      } catch {}

      if (typeof window !== "undefined") {
        localStorage.removeItem("user");

        alert("Tu sesión expiró. Vuelve a iniciar sesión.");

        window.location.href = "/";
      }

      return Promise.reject(error);
    }

    return Promise.reject(
      new ApiError(
        error.response?.data?.message ?? "Error desconocido",
        error.response?.status ?? 500,
        error.response?.data,
      ),
    );
  },
);
