import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "Bharat Digital",
    timestamp: new Date().toISOString(),
    cmsMode: process.env.STRAPI_API_URL ? "strapi" : "verified-seed",
  });
}
