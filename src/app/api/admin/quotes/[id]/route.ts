import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminPasscode } from "@/lib/auth";
import { UpdateQuoteStatusSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminPasscode(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = UpdateQuoteStatusSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const quote = await prisma.estimateQuote.update({
    where: { id },
    data: { status: parsed.data.status },
  });

  return NextResponse.json({ quote });
}
