import { NextResponse } from "next/server";

import { buildDemonstrationPdf, canDownloadOrderPdf } from "@/domains/commerce";
import { getCurrentUser } from "@/lib/auth/session";
import { findAnalysisById, findOrderById } from "@/lib/persistence/repository";

export async function GET(
  _request: Request,
  context: { params: Promise<{ orderId: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  const { orderId } = await context.params;
  const order = await findOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  if (!canDownloadOrderPdf(order, user.id, user.role)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const analysis = await findAnalysisById(order.analysisId);
  if (!analysis) {
    return NextResponse.json({ error: "analysis_missing" }, { status: 404 });
  }

  const bytes = await buildDemonstrationPdf(analysis);
  return new NextResponse(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="mapa-demostracion-${order.publicNumber}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
