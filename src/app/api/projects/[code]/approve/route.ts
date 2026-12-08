import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { ApproveMilestoneSchema } from "@/lib/validation";

interface MilestoneRecord {
  name: string;
  status: string;
  date: string;
}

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
    const parsed = ApproveMilestoneSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid milestone index" }, { status: 400 });
    }

    const milestones: MilestoneRecord[] = JSON.parse(project.milestonesJson);
    const idx = parsed.data.milestoneIndex;
    if (idx < 0 || idx >= milestones.length) {
      return NextResponse.json({ error: "Milestone out of range" }, { status: 400 });
    }

    milestones[idx].status = "APPROVED";
    const approvedCount = milestones.filter((m) => m.status === "APPROVED").length;
    const progressPercent = Math.round((approvedCount / milestones.length) * 100);

    const updated = await prisma.clientProject.update({
      where: { id: project.id },
      data: {
        milestonesJson: JSON.stringify(milestones),
        progressPercent,
        currentStage: progressPercent === 100 ? "LAUNCHED" : project.currentStage,
      },
      include: {
        revisions: { orderBy: { createdAt: "desc" } },
      },
    });

    return NextResponse.json({ project: updated });
  } catch (error) {
    console.error("Failed to approve milestone:", error);
    return NextResponse.json(
      { error: "Unable to approve milestone" },
      { status: 500 }
    );
  }
}
