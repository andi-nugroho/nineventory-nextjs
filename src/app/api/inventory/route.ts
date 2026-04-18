import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { z } from "zod";

const inventorySchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  stockTotal: z.number().int().min(0),
  stock: z.number().int().min(0),
  kondisi: z.enum(["BAIK", "RUSAK_RINGAN", "RUSAK_BERAT"]).default("BAIK"),
  location: z.string().min(1),
  description: z.string().optional(),
  image: z.string().optional(),
  lowStockThreshold: z.number().int().min(0).default(5),
});

export async function GET() {
  const items = await prisma.inventory.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    return new NextResponse("Unauthorized", { status: 403 });
  }

  try {
    const json = await req.json();
    const data = inventorySchema.parse(json);
    const item = await prisma.inventory.create({ data });
    return NextResponse.json(item);
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
