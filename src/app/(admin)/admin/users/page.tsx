import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
        _count: { select: { loans: true } }
    }
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Daftar Pengguna</h1>

      <div className="bg-white rounded-md border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
             <TableRow>
               <TableHead>Nama Pengguna</TableHead>
               <TableHead>Email</TableHead>
               <TableHead>Peran</TableHead>
               <TableHead className="text-center">Total Pinjaman</TableHead>
               <TableHead>Terdaftar</TableHead>
             </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    {user.role === "ADMIN" ? (
                        <Badge className="bg-purple-500">Administrator</Badge>
                    ) : (
                        <Badge variant="outline">User Biasa</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center font-medium">
                      {user._count.loans}
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">{formatDateTime(user.createdAt)}</TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
