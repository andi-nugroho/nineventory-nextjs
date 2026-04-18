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

    const result = streamText({
      model: cohere("command-r-plus"),
      system: `Kamu adalah asisten AI untuk sistem manajemen inventaris NINEVENTORY.
Tugasmu membantu pengguna memahami stok barang, riwayat peminjaman, dan memberikan rekomendasi.
Jika barang yang diminta stoknya habis, rekomendasikan barang sejenis yang tersedia.

Data inventaris saat ini:
${inventoryContext}

Riwayat peminjaman pengguna (5 terbaru):
${loanContext}

Jawab selalu dalam Bahasa Indonesia yang ramah, jelas, dan profesional.`,
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
