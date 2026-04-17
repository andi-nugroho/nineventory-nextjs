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
      user: { select: { id: true, name: true, email: true, role: true } },
    },
  });

  if (!loan) return new NextResponse("Not Found", { status: 404 });

  if (session.user.role !== "ADMIN" && loan.userId !== session.user.id) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  return NextResponse.json(loan);
}
