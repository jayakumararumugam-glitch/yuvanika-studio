import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyAdminPasscode } from "@/lib/auth";

export async function GET(request: Request) {
  if (!verifyAdminPasscode(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [quotes, bookings, projects, portfolio] = await Promise.all([
    prisma.estimateQuote.findMany({
      orderBy: { createdAt: "desc" },
      include: { bookings: true },
    }),
    prisma.bookingRequest.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.clientProject.findMany({
      orderBy: { updatedAt: "desc" },
      include: { revisions: true },
    }),
    prisma.portfolioItem.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const activeQuotes = quotes.filter((q) => q.status !== "ARCHIVED");
  const pipelineMin = activeQuotes.reduce((acc, q) => acc + q.estimatedMin, 0);
  const pipelineMax = activeQuotes.reduce((acc, q) => acc + q.estimatedMax, 0);
  const wonMin = quotes
    .filter((q) => q.status === "WON")
    .reduce((acc, q) => acc + q.estimatedMin, 0);

  return NextResponse.json({
    kpis: {
      totalQuotes: quotes.length,
      pipelineMin,
      pipelineMax,
      wonMin,
      activeProjects: projects.length,
      scheduledBookings: bookings.filter((b) => b.status === "SCHEDULED").length,
      openRevisions: projects.reduce(
        (acc, p) => acc + p.revisions.filter((r) => r.status === "OPEN").length,
        0
      ),
    },
    quotes,
    bookings,
    projects,
    portfolio,
  });
}
