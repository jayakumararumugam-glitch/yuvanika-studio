import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { CreateQuoteSchema } from "@/lib/validation";
import { calculateEstimate } from "@/lib/pricing/calculator";
import { verifyAdminPasscode } from "@/lib/auth";

function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `YUV-2026-${randomDigits}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref = searchParams.get("ref");

  if (ref) {
    const quote = await prisma.estimateQuote.findUnique({
      where: { referenceCode: ref.trim().toUpperCase() },
      include: { bookings: true },
    });
    if (!quote) {
      return NextResponse.json({ error: "Quote not found" }, { status: 404 });
    }
    return NextResponse.json({ quote });
  }

  if (!verifyAdminPasscode(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const quotes = await prisma.estimateQuote.findMany({
    orderBy: { createdAt: "desc" },
    include: { bookings: true },
  });

  return NextResponse.json({ quotes });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = CreateQuoteSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const breakdown = calculateEstimate({
      domain: data.domain,
      services: data.services,
      complexity: data.complexity,
      addons: data.addons,
      timeline: data.timeline,
    });

    // Ensure unique reference code
    let referenceCode = generateReferenceCode();
    const exists = await prisma.estimateQuote.findUnique({
      where: { referenceCode },
    });
    if (exists) {
      referenceCode = `${generateReferenceCode()}-${Math.floor(Math.random() * 9)}`;
    }

    const created = await prisma.$transaction(async (tx) => {
      const quote = await tx.estimateQuote.create({
        data: {
          referenceCode,
          clientName: data.clientName,
          clientEmail: data.clientEmail,
          company: data.company,
          domain: data.domain,
          aestheticPreset: data.aestheticPreset,
          selectedServicesJson: JSON.stringify(data.services),
          complexityTier: data.complexity,
          addonsJson: JSON.stringify(data.addons),
          timelineTier: data.timeline,
          estimatedMin: breakdown.totalMin,
          estimatedMax: breakdown.totalMax,
          estimatedWeeks: breakdown.estimatedWeeks,
          milestonesJson: JSON.stringify(breakdown.milestones),
          notes: data.notes ?? "",
          status: "NEW",
        },
      });

      let booking = null;
      if (data.booking) {
        booking = await tx.bookingRequest.create({
          data: {
            quoteId: quote.id,
            clientName: data.clientName,
            clientEmail: data.clientEmail,
            preferredDate: data.booking.preferredDate,
            preferredSlot: data.booking.preferredSlot,
            timezone: data.booking.timezone,
            notes: data.notes ?? "",
            status: "SCHEDULED",
          },
        });
      }

      return { quote, booking };
    });

    return NextResponse.json(
      {
        quote: created.quote,
        booking: created.booking,
        breakdown,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create quote:", error);
    return NextResponse.json(
      { error: "Unable to create quote right now." },
      { status: 500 }
    );
  }
}
