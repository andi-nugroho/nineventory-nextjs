import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(1),
  username: z.string().min(3).optional(),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const data = registerSchema.parse(json);

    // Generate username from name if not provided
    const username = data.username || data.name.toLowerCase().replace(/\s+/g, ".");

    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      return new NextResponse("Email already exists", { status: 400 });
    }

    const existingUsername = await prisma.user.findUnique({
      where: { username },
    });
    if (existingUsername) {
      return new NextResponse("Username already exists", { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        username,
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: "USER",
      },
    });

    return NextResponse.json({ id: user.id, email: user.email });
  } catch (error: any) {
    return new NextResponse(error.message, { status: 400 });
  }
}
