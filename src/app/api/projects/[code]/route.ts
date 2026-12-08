import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const normalized = code.trim().toUpperCase();

  const project = await prisma.clientProject.findUnique({
    where: { projectCode: normalized },
    include: {
      revisions: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!project) {
    return NextResponse.json(
      { error: `No active project found for code "${normalized}".` },
      { status: 404 }
    );
  }

  return NextResponse.json({ project });
}
