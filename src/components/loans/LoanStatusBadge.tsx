import { Badge } from "@/components/ui/badge";
import { LoanStatus } from "@prisma/client";

export function LoanStatusBadge({ status }: { status: LoanStatus }) {
  switch (status) {
    case "PENDING":
      return <Badge className="bg-yellow-500 hover:bg-yellow-600">Menunggu</Badge>;
    case "APPROVED":
      return <Badge className="bg-green-500 hover:bg-green-600">Disetujui</Badge>;
    case "RETURNED":
      return <Badge className="bg-blue-500 hover:bg-blue-600">Dikembalikan</Badge>;
    case "REJECTED":
      return <Badge variant="destructive">Ditolak</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
}
