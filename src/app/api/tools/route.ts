import { NextResponse } from "next/server";
import { aiTools } from "@/lib/ai-tools";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: aiTools,
  });
}
