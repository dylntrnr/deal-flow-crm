import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { deals } from "@/lib/db/schema";
import { isAuthorized } from "@/lib/auth";

function parseCsvLine(line: string) {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === "\"") {
      if (inQuotes && line[i + 1] === "\"") {
        current += "\"";
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current);
  return values;
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { csv } = await request.json();
  if (!csv) {
    return NextResponse.json({ error: "CSV required" }, { status: 400 });
  }

  const lines: string[] = csv.trim().split(/\r?\n/);
  const headers = parseCsvLine(lines.shift() || "").map((h) => h.trim());
  const now = new Date();
  const inserts = lines.map((line) => {
    const values = parseCsvLine(line);
    const record: Record<string, string> = {};
    headers.forEach((header, index) => {
      record[header] = values[index] ?? "";
    });
    return {
      name: record.name,
      website: record.website || null,
      sector: record.sector || null,
      stage: record.stage || "Inbound",
      description: record.description || null,
      raiseAmount: record.raise_amount || null,
      score: record.score ? Number(record.score) : null,
      leadSource: record.lead_source || null,
      updatedAt: now,
      lastActivity: now,
    };
  });

  if (inserts.length) {
    await db.insert(deals).values(inserts);
  }

  return NextResponse.json({ inserted: inserts.length });
}
