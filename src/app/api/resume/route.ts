import { NextRequest } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET(req: NextRequest) {
  // Always read from the public folder on Vercel/Next
  const filePath = path.join(process.cwd(), "public", "Kuntal_Pramanik.pdf");

  try {
    const data = await fs.readFile(filePath);

    const headers = new Headers({
      "Content-Type": "application/pdf",
      "Cache-Control": "public, max-age=86400",
    });

    const { searchParams } = new URL(req.url);
    if (searchParams.get("download") === "1") {
      headers.set(
        "Content-Disposition",
        'attachment; filename="Kuntal_Pramanik.pdf"'
      );
    }

    // Wrap as Uint8Array for Response body
    const body = new Uint8Array(data);
    return new Response(body, { status: 200, headers });
  } catch {
    return new Response("Resume not found", { status: 404 });
  }
}
