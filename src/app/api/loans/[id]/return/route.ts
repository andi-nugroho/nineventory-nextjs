import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;

  try {
    const loan = await prisma.$transaction(async (tx) => {
      const existingLoan = await tx.loan.findUnique({
        where: { id },
        include: { loanDetails: true },
      });

      if (!existingLoan) throw new Error("Loan not found");
      if (existingLoan.status !== "APPROVED") {
        throw new Error("Only APPROVED loans can be returned");
      }

      // Authorization: admin can return any, user can only return their own
      if (session.user.role !== "ADMIN" && existingLoan.userId !== session.user.id) {
        throw new Error("Forbidden");
      }

      // Restore stock (stok_tersedia)
      for (const item of existingLoan.loanDetails) {
        await tx.inventory.update({
          where: { id: item.inventoryId },
          data: { stock: { increment: item.quantity } },
        });
      }

      // Mark returned quantity on each detail
      for (const item of existingLoan.loanDetails) {
        await tx.loanDetail.update({
          where: { id: item.id },
          data: { returnedQuantity: item.quantity },
        });
      }

      // Update loan: set status + actual return date (tanggal_kembali)
      return tx.loan.update({
        where: { id },
        data: {
          status: "RETURNED",
          tanggalKembali: new Date(),
        },
      });
    });

    return NextResponse.json(loan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
