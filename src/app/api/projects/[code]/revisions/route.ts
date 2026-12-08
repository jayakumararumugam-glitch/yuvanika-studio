import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { CreateRevisionSchema } from "@/lib/validation";

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const normalized = code.trim().toUpperCase();

  const project = await prisma.clientProject.findUnique({
    where: { projectCode: normalized },
  });

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = CreateRevisionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const revision = await prisma.revisionNote.create({
      data: {
        projectId: project.id,
        milestoneName: parsed.data.milestoneName,
        author: parsed.data.author,
        comment: parsed.data.comment,
        status: "OPEN",
      },
    });

    return NextResponse.json({ revision }, { status: 201 });
  } catch (error) {
    console.error("Failed to create revision:", error);
    return NextResponse.json(
      { error: "Unable to post revision note" },
      { status: 500 }
    );
  }
}
