import { NextResponse } from "next/server";
import { BookBlueprintSchema } from "@/lib/bookSchema";
import { createGoogleDocFromBook } from "@/lib/googleDocs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const book = BookBlueprintSchema.parse(body.book);
    const document = await createGoogleDocFromBook(book);
    return NextResponse.json({ document });
  } catch (error) {
    console.error("/api/export error", error);
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Unexpected error exporting Google Doc." }, { status: 500 });
  }
}
