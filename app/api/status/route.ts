import { NextResponse } from "next/server";
import { CMS_TIMEOUT_MS } from "@/app/lib/cms";

const DEFAULT_STATUS = {
  Website: true,
  GymTie: true,
  ClassTie: true,
  YoungMenu: true,
  DevaPatha: true,
  Livonomi: true,
  ServTie: true,
  CureTie: true,
  Onebest: true,
  cloud: true,
};

export async function GET() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return NextResponse.json({ data: DEFAULT_STATUS });
  }

  try {
    const res = await fetch(`${apiUrl}/status`, {
      cache: "no-store",
      signal: AbortSignal.timeout(CMS_TIMEOUT_MS),
    });
    if (!res.ok) {
      return NextResponse.json({ data: DEFAULT_STATUS }, { status: 200 });
    }

    const json = await res.json();
    const data = json?.data ?? {};

    return NextResponse.json({
      data: {
        ...DEFAULT_STATUS,
        ...data,
      },
    });
  } catch {
    return NextResponse.json({ data: DEFAULT_STATUS }, { status: 200 });
  }
}

