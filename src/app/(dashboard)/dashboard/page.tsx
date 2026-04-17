import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, History, AlertTriangle, AlertCircle } from "lucide-react";

export default async function UserDashboard() {
  const stats = await prisma.$transaction([
    prisma.inventory.count(),
    prisma.loan.count({ where: { status: "APPROVED" } }),
import { auth } from "@/auth";
import { 
  Box, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Activity,
  History,
  Box as BoxIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) return null;

  const isAdmin = session.user.role === "ADMIN";

  // Shared data
  const totalItems = await prisma.inventory.count();
  const availableItems = await prisma.inventory.aggregate({
    _sum: { stock: true }
  });
  
  const activeLoans = await prisma.loan.count({
    where: { status: "APPROVED" }
  });

  const pendingLoans = await prisma.loan.count({
    where: { status: "PENDING" }
  });

  const lowStockItems = await prisma.inventory.findMany({
    where: {
      stock: { lte: prisma.inventory.fields.lowStockThreshold }
    },
    take: 3
  });

  const recentActivities = await prisma.loan.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      user: true,
      loanDetails: {
        include: { inventory: true }
      }
    }
  });

  return (
            <div className="p-2 bg-yellow-100 rounded-xl group-hover:bg-yellow-600 group-hover:text-white transition-all">
               <AlertCircle className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black font-heading tracking-tighter">{pendingLoans}</div>
            <p className="text-xs text-yellow-600/50 mt-1 font-bold">Awaiting Protocol</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl shadow-red-500/10 bg-gradient-to-br from-red-50 to-white overflow-hidden group">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-red-600/70">Stok Rendah</CardTitle>
            <div className="p-2 bg-red-100 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-all">
               <AlertTriangle className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black font-heading tracking-tighter">{lowStockItems.length}</div>
            <p className="text-xs text-red-600/50 mt-1 font-bold">Critical Thresholds</p>
          </CardContent>
        </Card>
      </div>

      {lowStockItems.length > 0 && (
        <Card className="border-none shadow-2xl shadow-red-500/10 overflow-hidden rounded-3xl">
          <CardHeader className="bg-red-600 text-white p-6">
            <CardTitle className="flex items-center gap-3 text-xl font-black uppercase tracking-widest italic font-heading">
              <AlertTriangle className="h-6 w-6 animate-bounce" />
              Critical Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-gray-50">
              {lowStockItems.map((item) => (
                <li key={item.id} className="p-6 flex justify-between items-center bg-white hover:bg-red-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
                        <Package className="w-6 h-6" />
                     </div>
                     <div>
                       <p className="font-bold text-gray-900 text-lg">{item.name}</p>
                       <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{item.category}</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                     <div className="bg-red-600 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                       Sisa: {item.stock} Unit
                     </div>
                     <p className="text-[10px] text-gray-400 font-bold uppercase">Threshold: {item.lowStockThreshold}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
