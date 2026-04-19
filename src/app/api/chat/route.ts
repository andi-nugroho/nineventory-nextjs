import { streamText, convertToModelMessages } from "ai";
import { createCohere } from "@ai-sdk/cohere";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

const cohere = createCohere({ apiKey: process.env.COHERE_API_KEY! });

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) return new Response("Unauthorized", { status: 401 });

    const { messages } = await req.json();

    const inventory = await prisma.inventory.findMany({
      select: { name: true, category: true, stock: true, lowStockThreshold: true },
    });

    const userLoans = await prisma.loan.findMany({
      where: { userId: session.user.id! },
      include: { loanDetails: { include: { inventory: { select: { name: true } } } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    const inventoryContext = inventory
      .map((i) => `${i.name} (${i.category}): stok ${i.stock}, batas rendah ${i.lowStockThreshold}`)
      .join("\n");

    const loanContext = userLoans
      .map((l) => `Loan ${l.id} status ${l.status}: ${l.loanDetails.map((d) => d.inventory.name).join(", ")}`)
      .join("\n");

    // Only send low stock context to speed up processing
    const lowStockItems = inventory.filter(i => i.stock <= i.lowStockThreshold);

    const result = streamText({
      model: cohere("command-r-08-2024"),
      system: `Kamu adalah asisten AI intelijen NINEVENTORY.
Jawab dengan "satset" (singkat, padat, profesional).
Gunakan data ini:
- Stok Rendah: ${lowStockItems.map(i => `${i.name} (${i.stock})`).join(", ")}
- Pinjaman Terakhirmu: ${loanContext}
- Total Katalog: ${inventory.length} items.`,
      messages: await convertToModelMessages(messages),
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
