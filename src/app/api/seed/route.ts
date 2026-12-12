import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { seedDefaultRules } from "@/lib/seedRules";

export async function GET() {
  try {
    await connectDB();
    const result = await seedDefaultRules();

    return NextResponse.json(
      {
        status: "ok",
        ...result,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      {
        status: "error",
        message:
          error instanceof Error ? error.message : "Failed to seed rules",
      },
      { status: 500 },
    );
  }
}
