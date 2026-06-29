import { Toast, ToastMessage } from "primereact/toast";
import { RefObject } from "react";

type ShowAlertParameters = {
  toast: RefObject<Toast | null>;
  tipo: "success" | "warning" | "error";
  message: string;
  status?: string | number;
};

export const showAlert = ({
  toast,
  tipo,
  message,
  status,
}: ShowAlertParameters) => {
  toast.current?.clear();
  const configAlerts = {
    success: {
      severity: "success",
      summary: "Éxito",
      detail: message,
      life: 5000,
      closable: true,
    },
    warning: {
      severity: "warn",
      summary: `Advertencia: ${status}`,
      detail: message,
      sticky: true,
      closable: true,
    },
    error: {
      severity: "error",
      summary: `Error : ${status ? status : ""}`,
      detail: message,
      sticky: true,
      closable: true,
    },
  };

  const alerta = configAlerts[tipo];
  if (alerta) {
    toast.current?.show(alerta as ToastMessage);
  }
};
