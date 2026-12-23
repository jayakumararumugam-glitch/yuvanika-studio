import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `YUV-CONT-${randomDigits}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      clientName,
      clientEmail,
      phone,
      company,
      country,
      services,
      budget,
      projectDescription,
      consent,
      honeypot,
    } = body;

    // Spam protection: Honeypot check
    if (honeypot) {
      return NextResponse.json({ error: "Spam detected." }, { status: 400 });
    }

    if (!clientName || !clientEmail || !company || !consent) {
      return NextResponse.json(
        { error: "Please fill in all required fields and provide privacy consent." },
        { status: 400 }
      );
    }

    // Duplicate submission check (same email within last 2 minutes)
    const recentDuplicate = await prisma.estimateQuote.findFirst({
      where: {
        clientEmail: clientEmail.trim().toLowerCase(),
        createdAt: {
          gte: new Date(Date.now() - 2 * 60 * 1000),
        },
      },
    });

    if (recentDuplicate) {
      return NextResponse.json(
        {
          error: "Duplicate submission detected. You have already submitted an inquiry recently.",
          referenceCode: recentDuplicate.referenceCode,
        },
        { status: 429 }
      );
    }

    let referenceCode = generateReferenceCode();
    const existing = await prisma.estimateQuote.findUnique({
      where: { referenceCode },
    });
    if (existing) {
      referenceCode = `${referenceCode}-${Math.floor(Math.random() * 9)}`;
    }

    const notesSummary = [
      `Phone: ${phone || "Not provided"}`,
      `Country: ${country || "India"}`,
      `Budget: ${budget || "Standard"}`,
      `Description: ${projectDescription || ""}`,
    ].join(" | ");

    const created = await prisma.estimateQuote.create({
      data: {
        referenceCode,
        clientName: clientName.trim(),
        clientEmail: clientEmail.trim().toLowerCase(),
        company: company.trim(),
        domain: "TECH",
        aestheticPreset: "TECH",
        selectedServicesJson: JSON.stringify(services || ["WEB_2D"]),
        complexityTier: "GROWTH",
        addonsJson: JSON.stringify([]),
        timelineTier: "STANDARD",
        estimatedMin: 15000,
        estimatedMax: 50000,
        estimatedWeeks: 3,
        milestonesJson: JSON.stringify([]),
        notes: notesSummary,
        status: "NEW",
      },
    });

    return NextResponse.json(
      {
        success: true,
        referenceCode: created.referenceCode,
        message: "Inquiry received successfully. Our studio team will reach out within 24 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Unable to process contact submission right now." },
      { status: 500 }
    );
  }
}
