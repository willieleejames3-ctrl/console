import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql`
    SELECT id, name, streak, last_done,
      (last_done = CURRENT_DATE) AS done_today
    FROM habits
    ORDER BY id ASC
  `;
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { name } = await req.json();
  if (!name?.trim()) {
    return NextResponse.json({ error: "name required" }, { status: 400 });
  }
  const rows = await sql`
    INSERT INTO habits (name) VALUES (${name.trim()})
    RETURNING id, name, streak, last_done,
      (last_done = CURRENT_DATE) AS done_today
  `;
  return NextResponse.json(rows[0], { status: 201 });
}
