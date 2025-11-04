import { NextResponse } from "next/server";
import { BookConfigSchema } from "@/lib/bookSchema";
import { createBookBlueprint } from "@/lib/gemini";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = BookConfigSchema.parse(body.config);
    const book = await createBookBlueprint(payload);
    return NextResponse.json({ book });
  } catch (error) {
    console.error("/api/generate error", error);
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Unexpected error generating book." }, { status: 500 });
  }
}
