import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return new NextResponse("Unauthorized", { status: 403 });
  }

  const { id } = await params;

  // Optional: admin can set expected return date
  let tanggalKembaliRencana: Date | null = null;
  try {
    const body = await req.json();
    if (body.tanggalKembaliRencana) {
      tanggalKembaliRencana = new Date(body.tanggalKembaliRencana);
    }
  } catch {
    // No body is fine
  }

  try {
    const loan = await prisma.$transaction(async (tx) => {
      const existingLoan = await tx.loan.findUnique({
        where: { id },
        include: { loanDetails: true },
      });

      if (!existingLoan) throw new Error("Loan not found");
      if (existingLoan.status !== "PENDING") {
        throw new Error("Loan is not in PENDING state");
      }

      // Check stock availability
      for (const item of existingLoan.loanDetails) {
        const inv = await tx.inventory.findUnique({
          where: { id: item.inventoryId },
        });
        if (!inv || inv.stock < item.quantity) {
          throw new Error(`Insufficient stock for inventory id: ${item.inventoryId}`);
        }
      }

      // Decrement stok_tersedia (available stock)
      for (const item of existingLoan.loanDetails) {
        await tx.inventory.update({
          where: { id: item.inventoryId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // Update loan status + set expected return date if provided
      return tx.loan.update({
        where: { id },
        data: {
          status: "APPROVED",
          tanggalKembaliRencana,
        },
      });
    });

    return NextResponse.json(loan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
