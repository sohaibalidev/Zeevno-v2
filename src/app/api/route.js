import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      success: true,
      service: "Zeevno API",
      version: "v2",
      status: "operational",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
