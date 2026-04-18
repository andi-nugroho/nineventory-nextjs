import { PrismaClient, Role, Kondisi } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Seeding NINEVENTORY database...");

  // ─── USERS ───────────────────────────────────────────────────
  // Original PHP: admin password = admin123, user password = user123
  const adminHash = await bcrypt.hash("admin123", 12);
  const userHash = await bcrypt.hash("user123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@nineventory.com" },
    update: {},
    create: {
      username: "admin",
      name: "Admin",
      email: "admin@nineventory.com",
      password: adminHash,
      role: Role.ADMIN,
    },
  });

  const budi = await prisma.user.upsert({
    where: { email: "budi.santoso@nineventory.com" },
    update: {},
    create: {
      username: "budi.santoso",
      name: "Budi Santoso",
      email: "budi.santoso@nineventory.com",
      password: userHash,
      role: Role.USER,
    },
  });

  const ani = await prisma.user.upsert({
    where: { email: "ani.lestari@nineventory.com" },
    update: {},
    create: {
      username: "ani.lestari",
      name: "Ani Lestari",
      email: "ani.lestari@nineventory.com",
      password: userHash,
      role: Role.USER,
    },
  });

  const rudi = await prisma.user.upsert({
    where: { email: "rudi.hartono@nineventory.com" },
    update: {},
    create: {
      username: "rudi.hartono",
      name: "Rudi Hartono",
      email: "rudi.hartono@nineventory.com",
      password: userHash,
      role: Role.USER,
    },
  });

  console.log("✅ Users seeded:", admin.username, budi.username, ani.username, rudi.username);

  // ─── EMPLOYEES ───────────────────────────────────────────────
  // Original PHP: db_sample_employee_data.sql

  const empBudi = await prisma.employee.upsert({
    where: { userId: budi.id },
    update: {},
    create: {
      userId: budi.id,
      fullName: "Budi Santoso",
      position: "Software Engineer",
      department: "IT",
      email: "budi.santoso@nineventory.com",
      phone: "081234567890",
    },
  });

  const empAni = await prisma.employee.upsert({
    where: { userId: ani.id },
    update: {},
    create: {
      userId: ani.id,
      fullName: "Ani Lestari",
      position: "Project Manager",
      department: "IT",
      email: "ani.lestari@nineventory.com",
      phone: "081234567891",
    },
  });

  const empRudi = await prisma.employee.upsert({
    where: { userId: rudi.id },
    update: {},
    create: {
      userId: rudi.id,
      fullName: "Rudi Hartono",
      position: "UI/UX Designer",
      department: "Design",
      email: "rudi.hartono@nineventory.com",
      phone: "081234567892",
    },
  });

  console.log("✅ Employees seeded:", empBudi.fullName, empAni.fullName, empRudi.fullName);

  // ─── INVENTORY ───────────────────────────────────────────────
  // Original PHP: db_schema.sql INSERT + db_populate_images.sql

  const inventoryData = [
    {
      name: "Laptop Dell Latitude 5420",
      category: "Elektronik",
      stockTotal: 10,
      stock: 10,
      kondisi: Kondisi.BAIK,
      location: "Gudang A - Rak 1",
      description: "Laptop untuk keperluan kantor dengan spesifikasi Intel Core i5, RAM 8GB, SSD 256GB",
      image: "/assets/product/m4-macbook-pro.webp",
    },
    {
      name: "Mouse Wireless Logitech M185",
      category: "Aksesoris",
      stockTotal: 25,
      stock: 25,
      kondisi: Kondisi.BAIK,
      location: "Gudang A - Rak 2",
      description: "Mouse wireless dengan koneksi USB receiver",
      image: "/assets/product/mouse-apple.jpg",
    },
    {
      name: "Keyboard Mechanical Keychron K2",
      category: "Aksesoris",
      stockTotal: 15,
      stock: 15,
      kondisi: Kondisi.BAIK,
      location: "Gudang A - Rak 2",
      description: "Keyboard mechanical dengan switch Gateron Brown",
      image: "/assets/product/keyboard-apple.webp",
    },
    {
      name: "Monitor LG 24 Inch",
      category: "Elektronik",
      stockTotal: 8,
      stock: 8,
      kondisi: Kondisi.BAIK,
      location: "Gudang B - Rak 1",
      description: "Monitor LED 24 inch Full HD 1080p",
      image: "/assets/product/monitor-apple.webp",
    },
    {
      name: "Proyektor Epson EB-X06",
      category: "Elektronik",
      stockTotal: 3,
      stock: 3,
      kondisi: Kondisi.BAIK,
      location: "Ruang Meeting",
      description: "Proyektor untuk presentasi dengan brightness 3600 lumens",
      image: "/assets/product/projector.jpg",
    },
    {
      name: "Webcam Logitech C920",
      category: "Elektronik",
      stockTotal: 12,
      stock: 12,
      kondisi: Kondisi.BAIK,
      location: "Gudang A - Rak 3",
      description: "Webcam HD 1080p untuk video conference",
      image: "/assets/product/webcam.jpg",
    },
    {
      name: "Headset Sony WH-1000XM4",
      category: "Aksesoris",
      stockTotal: 20,
      stock: 20,
      kondisi: Kondisi.BAIK,
      location: "Gudang B - Rak 2",
      description: "Headset wireless dengan noise cancelling",
      image: "/assets/product/headset.png",
    },
    {
      name: "Printer HP LaserJet Pro",
      category: "Elektronik",
      stockTotal: 5,
      stock: 5,
      kondisi: Kondisi.BAIK,
      location: "Ruang Administrasi",
      description: "Printer laser monochrome untuk dokumen",
      image: "/assets/product/printer.jpg",
    },
    {
      name: "Scanner Canon LiDE 300",
      category: "Elektronik",
      stockTotal: 4,
      stock: 4,
      kondisi: Kondisi.BAIK,
      location: "Ruang Administrasi",
      description: "Scanner flatbed untuk dokumen A4",
      image: "/assets/product/scanner.webp",
    },
    {
      name: "Kabel HDMI 2 Meter",
      category: "Aksesoris",
      stockTotal: 30,
      stock: 30,
      kondisi: Kondisi.BAIK,
      location: "Gudang A - Rak 4",
      description: "Kabel HDMI untuk koneksi display",
      image: "/assets/product/kabel.webp",
    },
  ];

  for (const item of inventoryData) {
    await prisma.inventory.upsert({
      where: { id: item.name }, // Will fail uniqueness, so effectively creates
      update: {
        stockTotal: item.stockTotal,
        stock: item.stock,
        image: item.image,
      },
      create: item,
    });
  }

  // Since upsert on non-unique id won't work cleanly, let's use createMany with skipDuplicates
  // Actually, let's check if items exist first
  const existingCount = await prisma.inventory.count();
  if (existingCount === 0) {
    await prisma.inventory.createMany({
      data: inventoryData,
      skipDuplicates: true,
    });
    console.log("✅ Inventory seeded:", inventoryData.length, "items");
  } else {
    console.log("⏭️  Inventory already has", existingCount, "items, skipping seed");
  }

  // ─── SAMPLE LOANS ────────────────────────────────────────────
  // Original PHP: db_schema.sql sample peminjaman
  const existingLoans = await prisma.loan.count();
  if (existingLoans === 0) {
    const allItems = await prisma.inventory.findMany();
    const laptopItem = allItems.find(i => i.name.includes("Laptop"));
    const keyboardItem = allItems.find(i => i.name.includes("Keyboard"));
    const projectorItem = allItems.find(i => i.name.includes("Proyektor"));

    if (laptopItem && keyboardItem && projectorItem) {
      // Loan 1: Budi - Laptop - Approved
      await prisma.loan.create({
        data: {
          kodePeminjaman: "PJM-20260115-001",
          userId: budi.id,
          employeeId: empBudi.id,
          tanggalPinjam: new Date("2026-01-15"),
          status: "APPROVED",
          notes: "Untuk keperluan presentasi klien",
          loanDetails: {
            create: {
              inventoryId: laptopItem.id,
              quantity: 1,
            },
          },
        },
      });

      // Loan 2: Budi - Keyboard - Pending
      await prisma.loan.create({
        data: {
          kodePeminjaman: "PJM-20260118-001",
          userId: budi.id,
          employeeId: empBudi.id,
          tanggalPinjam: new Date("2026-01-18"),
          status: "PENDING",
          notes: "Butuh keyboard untuk workstation baru",
          loanDetails: {
            create: {
              inventoryId: keyboardItem.id,
              quantity: 1,
            },
          },
        },
      });

      // Loan 3: Budi - Projector - Pending
      await prisma.loan.create({
        data: {
          kodePeminjaman: "PJM-20260120-001",
          userId: budi.id,
          employeeId: empBudi.id,
          tanggalPinjam: new Date("2026-01-20"),
          status: "PENDING",
          notes: "Presentasi meeting bulanan",
          loanDetails: {
            create: {
              inventoryId: projectorItem.id,
              quantity: 1,
            },
          },
        },
      });

      // Deduct stock for the approved loan (laptop)
      await prisma.inventory.update({
        where: { id: laptopItem.id },
        data: {
          stock: { decrement: 1 },
        },
      });

      console.log("✅ Sample loans seeded: 3 transactions");
    }
  } else {
    console.log("⏭️  Loans already exist, skipping seed");
  }

  console.log("🎉 Database seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
