import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql`
    SELECT id, label, minutes, created_at
    FROM focus_sessions
    WHERE created_at >= CURRENT_DATE
    ORDER BY created_at DESC
  `;
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { label, minutes } = await req.json();
  const m = Number(minutes);
  if (!label?.trim() || !Number.isFinite(m) || m <= 0) {
    return NextResponse.json({ error: "label and positive minutes required" }, { status: 400 });
  }
  const rows = await sql`
    INSERT INTO focus_sessions (label, minutes)
    VALUES (${label.trim()}, ${Math.round(m)})
    RETURNING id, label, minutes, created_at
  `;
  return NextResponse.json(rows[0], { status: 201 });
}
