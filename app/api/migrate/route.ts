import { NextRequest, NextResponse } from "next/server";
import { migrate } from "drizzle-orm/vercel-postgres/migrator";
import { db } from "@/lib/db";
import { isAuthorized } from "@/lib/auth";
import path from "path";

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await migrate(db, { migrationsFolder: path.join(process.cwd(), "lib/db/migrations") });
  return NextResponse.json({ ok: true });
}
