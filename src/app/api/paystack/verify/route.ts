import { NextResponse } from "next/server";

function generatePin(length = 10) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const reference = typeof body?.reference === "string" ? body.reference : "";
    const fullName = typeof body?.fullName === "string" ? body.fullName : "";
    const phone = typeof body?.phone === "string" ? body.phone : "";
    if (!reference || !fullName || !phone) {
      return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
    }
    const secret = process.env.PAYSTACK_SECRET_KEY;
    if (!secret) {
      return NextResponse.json({ success: false, message: "Server not configured" }, { status: 500 });
    }
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}` , {
      headers: { Authorization: `Bearer ${secret}` },
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json({ success: false, message: "Verification failed" }, { status: 502 });
    }
    const data = await res.json();
    const status = data?.data?.status;
    const amount = data?.data?.amount;
    const currency = data?.data?.currency;
    if (status !== "success" || amount !== 2000 || currency !== "GHS") {
      return NextResponse.json({ success: false, message: "Payment not valid" }, { status: 400 });
    }
    const pin = generatePin(10);
    return NextResponse.json({ success: true, pin });
  } catch {
    return NextResponse.json({ success: false, message: "Unexpected error" }, { status: 500 });
  }
}