import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { formatDateTime } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  History, 
  ArrowRight, 
  Printer, 
  Eye,
  Plus,
  Box
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export default async function LoansPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const loans = await prisma.loan.findMany({
    where: { userId: session.user.id },
    include: {
      loanDetails: {
        include: {
          inventory: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
