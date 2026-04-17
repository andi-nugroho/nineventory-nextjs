import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@nineventory.com" },
    update: {},
    create: {
      name: "Administrator",
      email: "admin@nineventory.com",
      password: await bcrypt.hash("admin123", 12),
      role: "ADMIN",
    },
  });

  await prisma.user.upsert({
    where: { email: "user@nineventory.com" },
    update: {},
    create: {
      name: "Test User",
      email: "user@nineventory.com",
      password: await bcrypt.hash("user123", 12),
      role: "USER",
    },
  });

  const inventoryItems = [
    { name: "Laptop Dell XPS 13", category: "Elektronik", stock: 10, lowStockThreshold: 2, description: "Laptop ultrabook untuk keperluan kantor" },
    { name: "Proyektor Epson EB-X51", category: "Elektronik", stock: 4, lowStockThreshold: 1, description: "Proyektor untuk presentasi dan meeting" },
    { name: "Kamera DSLR Canon EOS 200D", category: "Kamera", stock: 3, lowStockThreshold: 1, description: "Kamera untuk dokumentasi kegiatan" },
    { name: "Tripod Profesional", category: "Aksesoris Kamera", stock: 8, lowStockThreshold: 2, description: "Tripod stabil untuk kamera" },
    { name: "Microphone Condenser", category: "Audio", stock: 6, lowStockThreshold: 2, description: "Mikrofon untuk rekaman dan podcast" },
    { name: "Drone DJI Mini 3", category: "Drone", stock: 2, lowStockThreshold: 1, description: "Drone untuk aerial photography" },
    { name: "HDD Eksternal 1TB", category: "Storage", stock: 15, lowStockThreshold: 3, description: "Penyimpanan data portabel" },
    { name: "Whiteboard Portable", category: "Perlengkapan Meeting", stock: 5, lowStockThreshold: 1, description: "Papan tulis untuk rapat" },
  ];

  for (const item of inventoryItems) {
    await prisma.inventory.create({ data: item });
  }

  console.log("✅ Seed berhasil: 2 users dan 8 inventory items dibuat.");
}

main().catch(console.error).finally(() => prisma.$disconnect());
