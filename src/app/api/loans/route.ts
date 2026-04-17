import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { z } from "zod";

const cartItemSchema = z.object({
  inventoryId: z.string(),
  quantity: z.number().int().positive(),
});

const createLoanSchema = z.object({
  items: z.array(cartItemSchema).min(1),
  notes: z.string().optional(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const loans = await prisma.loan.findMany({
    where: { userId: session.user.id },
    include: {
      loanDetails: {
        include: { inventory: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(loans);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    const json = await req.json();
    const data = createLoanSchema.parse(json);

    // 1. Verify all stock is sufficient.
    for (const item of data.items) {
      const dbItem = await prisma.inventory.findUnique({
        where: { id: item.inventoryId },
      });
      if (!dbItem) {
        return new NextResponse(`Item mapping error: ${item.inventoryId} not found`, { status: 400 });
      }
      if (dbItem.stock < item.quantity) {
        return new NextResponse(`Stock insufficient for ${dbItem.name}`, { status: 400 });
      }
    }

    // 2. Create the loan with its details nested via Prisma transaction.
    // Notice: Stock is NOT deducted yet. It's deducted later on APPROVE per RULES.
    const loan = await prisma.$transaction(async (tx) => {
      return tx.loan.create({
        data: {
          userId: session.user.id,
          notes: data.notes,
          status: "PENDING",
          loanDetails: {
            create: data.items.map((i) => ({
              inventoryId: i.inventoryId,
              quantity: i.quantity,
            })),
          },
        },
        include: { loanDetails: true },
      });
    });

    return NextResponse.json(loan);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
