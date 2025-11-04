import { NextResponse } from "next/server";
import { BookConfigSchema } from "@/lib/bookSchema";
import { buildN8nWorkflow } from "@/lib/n8nWorkflow";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const config = BookConfigSchema.parse(body.config);
    const workflow = buildN8nWorkflow(config);
    return NextResponse.json({ workflow });
  } catch (error) {
    console.error("/api/workflow error", error);
    if (error instanceof Error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    return NextResponse.json({ message: "Unexpected error creating workflow." }, { status: 500 });
  }
}
