export interface HttpLogPayload {
  uid: string;
  level: "INFO" | "ERROR" | "WARN";
  endpoint: string;
  method: string;
  message: string;
  status?: number;
  duration?: number;
  request?: unknown;
  response?: unknown;
  error?: unknown;
}

export class HttpLogger {
  private static async send(payload: HttpLogPayload): Promise<void> {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_URL}api/logs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("Fallo silencioso al enviar el log:", error);
    }
  }

  static info(payload: HttpLogPayload): void {
    void this.send(payload);
  }

  static error(payload: HttpLogPayload): void {
    void this.send(payload);
  }

  static warn(payload: HttpLogPayload): void {
    void this.send(payload);
  }
}
