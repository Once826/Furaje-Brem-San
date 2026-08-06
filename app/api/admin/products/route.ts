import { NextRequest, NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/products";
import { getSession } from "@/lib/session";
import { parseProductInput } from "@/lib/validateProduct";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json({ products });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corp de cerere invalid." }, { status: 400 });
  }

  const { data, error } = parseProductInput(body);
  if (!data) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const product = await createProduct(data);
  return NextResponse.json({ product }, { status: 201 });
}
