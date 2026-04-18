import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  stockTotal: z.number().int().min(0).optional(),
  stock: z.number().int().min(0).optional(),
  kondisi: z.enum(["BAIK", "RUSAK_RINGAN", "RUSAK_BERAT"]).optional(),
  location: z.string().optional(),
  description: z.string().optional(),
  image: z.string().optional(),
  lowStockThreshold: z.number().int().min(0).optional(),
});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const item = await prisma.inventory.findUnique({
    where: { id },
  });
  if (!item) return new NextResponse("Not Found", { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(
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
    const data = updateSchema.parse(json);
    const item = await prisma.inventory.update({
      where: { id },
      data,
    });
    return NextResponse.json(item);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return new NextResponse("Unauthorized", { status: 403 });
  }
  const { id } = await params;

  try {
    await prisma.inventory.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
