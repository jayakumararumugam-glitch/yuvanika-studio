import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminPasscode } from "@/lib/auth";
import { UpdateProjectStageSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifyAdminPasscode(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json();
  const parsed = UpdateProjectStageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid stage update" }, { status: 400 });
  }

  const project = await prisma.clientProject.update({
    where: { id },
    data: {
      currentStage: parsed.data.currentStage,
      progressPercent: parsed.data.progressPercent,
    },
  });

  return NextResponse.json({ project });
}
