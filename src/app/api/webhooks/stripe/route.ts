export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";

export async function POST() {
    return NextResponse.json({ disabled: true }, { status: 410 });
}
