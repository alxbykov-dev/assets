import { NextResponse } from "next/server";

// No public download is configured for this local copy.
export function GET() {
  return NextResponse.json({ downloadUrl: null });
}
