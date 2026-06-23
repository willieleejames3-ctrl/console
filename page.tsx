import { sql } from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await sql`
    SELECT id, title, done, priority, created_at
    FROM tasks
    ORDER BY done ASC,
      CASE priority WHEN 'high' THEN 0 WHEN 'med' THEN 1 ELSE 2 END,
      created_at DESC
  `;
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { title, priority } = await req.json();
  if (!title?.trim()) {
    return NextResponse.json({ error: "title required" }, { status: 400 });
  }
  const p = ["low", "med", "high"].includes(priority) ? priority : "med";
  const rows = await sql`
    INSERT INTO tasks (title, priority)
    VALUES (${title.trim()}, ${p})
    RETURNING id, title, done, priority, created_at
  `;
  return NextResponse.json(rows[0], { status: 201 });
}
