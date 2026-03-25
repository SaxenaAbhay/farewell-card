import { NextResponse } from "next/server";
import { verifySeniorPassword } from "@/lib/seniors";

type VerifyPayload = {
  slug?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let payload: VerifyPayload;

  try {
    payload = (await request.json()) as VerifyPayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (typeof payload.slug !== "string" || typeof payload.password !== "string") {
    return NextResponse.json(
      { success: false, error: "Both slug and password are required." },
      { status: 400 },
    );
  }

  const isValid = verifySeniorPassword(payload.slug, payload.password);
  if (!isValid) {
    return NextResponse.json(
      { success: false, error: "Incorrect password for this card." },
      { status: 401 },
    );
  }

  return NextResponse.json({ success: true });
}
