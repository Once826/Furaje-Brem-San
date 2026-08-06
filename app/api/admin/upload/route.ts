import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { getSession } from "@/lib/session";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "products");
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// SVG is intentionally excluded - it can embed scripts and would be a
// stored XSS vector if ever rendered directly.
const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Fișier lipsă." }, { status: 400 });
  }

  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return NextResponse.json(
      { error: "Tip de fișier neacceptat. Folosiți JPG, PNG sau WEBP." },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Fișierul depășește 5MB." },
      { status: 400 }
    );
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });

  // Filename is fully server-generated (never derived from user input) to
  // prevent path traversal / arbitrary file overwrite.
  const filename = `${crypto.randomUUID()}${extension}`;
  const filePath = path.join(UPLOAD_DIR, filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(filePath, buffer);

  return NextResponse.json({ path: `/images/products/${filename}` });
}
