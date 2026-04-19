import { prisma } from "@/lib/prisma";
import { LoanRequestForm } from "@/components/loans/LoanRequestForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function NewLoanPage() {
  const session = await auth();
  if (!session) redirect("/login");

  const inventory = await prisma.inventory.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight text-gray-900 dark:text-white uppercase transition-colors">New Loan Request</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Select equipment from the list below to create a new loan request.</p>
      </div>

      <LoanRequestForm initialItems={inventory.map(item => ({
        ...item,
        image: item.image || undefined,
        description: item.description || undefined
      }))} />
    </div>
  );
}
