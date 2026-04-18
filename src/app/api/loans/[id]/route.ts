import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const loan = await prisma.loan.findUnique({
    where: { id },
    include: {
      loanDetails: { include: { inventory: true } },
      user: { select: { id: true, name: true, username: true, email: true, role: true } },
      employee: true,
    },
  });

  if (!loan) return new NextResponse("Not Found", { status: 404 });

  if (session.user.role !== "ADMIN" && loan.userId !== session.user.id) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  return NextResponse.json(loan);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const { status, adminNotes } = await req.json();

  const loan = await prisma.loan.findUnique({
    where: { id },
    include: { loanDetails: true },
  });

  if (!loan) return new NextResponse("Not Found", { status: 404 });

  // Authorization check
  if (session.user.role !== "ADMIN" && loan.userId !== session.user.id) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // Business logic: only admin can approve/reject
  if (status === "APPROVED" || status === "REJECTED") {
    if (session.user.role !== "ADMIN") return new NextResponse("Admin only", { status: 403 });
  }

  try {
    const updatedLoan = await prisma.$transaction(async (tx) => {
      // If status changes to APPROVED, deduct stock
      if (status === "APPROVED" && loan.status === "PENDING") {
        for (const detail of loan.loanDetails) {
          await tx.inventory.update({
            where: { id: detail.inventoryId },
            data: { stock: { decrement: detail.quantity } },
          });
        }
      }

      // If status changes to RETURNED, restore stock + set tanggalKembali
      if (status === "RETURNED" && loan.status === "APPROVED") {
        for (const detail of loan.loanDetails) {
          await tx.inventory.update({
            where: { id: detail.inventoryId },
            data: { stock: { increment: detail.quantity } },
          });

          // Mark returned quantity
          await tx.loanDetail.update({
            where: { id: detail.id },
            data: { returnedQuantity: detail.quantity },
          });
        }
      }

      return tx.loan.update({
        where: { id },
        data: {
          status,
          adminNotes: adminNotes || loan.adminNotes,
          ...(status === "RETURNED" ? { tanggalKembali: new Date() } : {}),
        },
      });
    });

    return NextResponse.json(updatedLoan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 500 });
  }
}
