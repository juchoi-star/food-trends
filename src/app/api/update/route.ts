import { NextRequest, NextResponse } from "next/server";

// This endpoint is called by Vercel Cron every day at 6:00 AM KST (21:00 UTC)
// vercel.json: { "crons": [{ "path": "/api/update", "schedule": "0 21 * * *" }] }
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // In production: fetch trending data from external APIs and update Firebase
    // Example data sources:
    //   - Naver DataLab API for search trends
    //   - Naver Local API for restaurant data
    //   - Public APIs for ingredient prices

    const updatedAt = new Date().toISOString();

    // TODO: Replace with actual Firebase write
    // const { db } = await import("@/lib/firebase-admin");
    // await db.collection("snapshots").doc(today).set({ keywords, updatedAt });

    return NextResponse.json({
      success: true,
      message: "Trend data updated successfully",
      updatedAt,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
