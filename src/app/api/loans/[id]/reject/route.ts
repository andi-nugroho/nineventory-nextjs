import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { z } from "zod";

const rejectSchema = z.object({
  adminNotes: z.string().optional(),
});

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return new NextResponse("Unauthorized", { status: 403 });
  }

  const { id } = await params;

  try {
    const json = await req.json();
    const data = rejectSchema.parse(json);

    const existingLoan = await prisma.loan.findUnique({
      where: { id },
    });
    if (!existingLoan || existingLoan.status !== "PENDING") {
      throw new Error("Loan not found or not PENDING");
    }

    const loan = await prisma.loan.update({
      where: { id },
      data: {
        status: "REJECTED",
        adminNotes: data.adminNotes,
      },
    });

    return NextResponse.json(loan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
