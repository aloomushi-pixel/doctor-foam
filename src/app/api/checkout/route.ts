export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";

export async function POST() {
    return NextResponse.json(
        {
            error: "Los pagos en línea están deshabilitados. Agenda tu servicio por WhatsApp.",
            whatsappUrl: "https://wa.me/525610846022",
        },
        { status: 410 }
    );
}
