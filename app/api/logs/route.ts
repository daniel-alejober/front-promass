import { NextRequest, NextResponse } from "next/server";
import { formatLogDate } from "@/utils/formatLogDate";

type IncomingServicio = {
  servicio?: string;
  Sistema?: string;
  sistema?: string;
  Tiempo?: number;
  tiempo?: number;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      uid,
      level,
      servicioPrincipal,
      mensaje,
      servicios = [],
      tiempoTotal = 0,
    } = body;

    if (!uid || !servicioPrincipal || !level) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    const safeServicios = Array.isArray(servicios) ? servicios : [];

    const serviciosNormalized = safeServicios.map((s: IncomingServicio) => ({
      servicio: s?.servicio ?? "",
      tiempo: s?.tiempo ?? s?.Tiempo ?? 0,
      sistema: s?.sistema ?? s?.Sistema ?? "",
    }));

    const safeMessage =
      typeof mensaje === "string" ? mensaje : JSON.stringify(mensaje);

    const logStructure = {
      log_data: {
        fecha: formatLogDate(),
        level,
        mensaje: `[uid=${uid}] [${servicioPrincipal}] ${safeMessage}`,
        servicios: serviciosNormalized,
        tiempoTotal,
      },
    };

    console.log(JSON.stringify(logStructure));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error en /api/log:", error);

    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
