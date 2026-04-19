import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Starting Supabase Keep-Alive Ping...");
  try {
    // Perform a simple query to keep the database active
    const userCount = await prisma.user.count();
    console.log(`✅ Connection successful. Total users in system: ${userCount}`);
    console.log("✨ Shield protocol maintained. Database is warm.");
  } catch (error) {
    console.error("❌ Keep-Alive Ping failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
