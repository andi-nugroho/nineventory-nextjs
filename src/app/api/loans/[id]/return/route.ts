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

      // Restore stock
      for (const item of existingLoan.loanDetails) {
        await tx.inventory.update({
          where: { id: item.inventoryId },
          data: { stock: { increment: item.quantity } },
        });
      }

      // Restore returned quantity explicitly to match what was taken out on return. (If partial return handled)
      for (const item of existingLoan.loanDetails) {
        await tx.loanDetail.update({
            where: { id: item.id },
            data: { returnedQuantity: item.quantity }
        })
      }

      return tx.loan.update({
        where: { id },
        data: { status: "RETURNED" },
      });
    });

    return NextResponse.json(loan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
