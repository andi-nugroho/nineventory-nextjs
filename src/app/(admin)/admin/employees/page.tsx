import { prisma } from "@/lib/prisma";
import { 
  Users, 
  UserPlus, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase,
  Edit,
  Trash2,
  UserCheck,
  Search,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default async function EmployeesPage() {
  const employees = await prisma.employee.findMany({
    include: {
      user: true
    },
    orderBy: { fullName: 'asc' }
  });

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900">Operative Registry</h1>
          <p className="text-gray-500 font-medium">Management of personnel and operational authorization levels.</p>
        </div>
        <Button className="h-12 px-6 bg-gray-900 hover:bg-black text-white rounded-2xl shadow-xl transition-all font-black uppercase tracking-widest text-[10px] gap-2 italic">
           <UserPlus className="w-4 h-4" /> Recruit Operative
        </Button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-[2rem] border border-gray-100 dark:border-gray-700 p-4 shadow-xl shadow-gray-200/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
             <Input 
                placeholder="Search by name, position, or department..." 
                className="pl-12 h-12 bg-gray-50 border-none rounded-xl font-medium focus-visible:ring-2 focus-visible:ring-orange-500/20"
             />
          </div>
          <Button variant="outline" className="h-12 rounded-xl border-gray-100 font-bold gap-2 text-gray-500">
             <Filter className="w-4 h-4" /> Filter Options
          </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50 uppercase">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Personnel Manifest</h3>
            <Badge className="bg-orange-50 text-orange-600 border-orange-100 font-black tracking-widest text-[10px] uppercase italic">{employees.length} Active Profiles</Badge>
        </div>
        
        <div className="overflow-x-auto">
          {employees.length === 0 ? (
            <div className="p-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto opacity-20">
                    <Users className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs italic">No personnel records found in the database</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow className="border-none">
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Handle / Department</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Position</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Comm-Link</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Access Node</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-50 text-[11px] font-bold">
                {employees.map((emp) => (
                  <TableRow key={emp.id} className="border-none hover:bg-gray-50 transition-colors group">
                    <TableCell className="px-8 py-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-gray-400 text-xl font-heading italic uppercase group-hover:bg-white group-hover:shadow-lg transition-all duration-300">
                                {emp.fullName[0]}
                            </div>
                            <div>
                                <div className="font-black text-gray-900 group-hover:text-black text-sm uppercase italic tracking-tighter">{emp.fullName}</div>
                                <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                   <Building2 className="w-3 h-3 text-orange-500/50" /> {emp.department || "UNASSIGNED"}
                                </div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="flex items-center gap-2 text-gray-600">
                           <Briefcase className="w-3.5 h-3.5 opacity-50" />
                           {emp.position || "Operator"}
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        <div className="space-y-1">
                            {emp.email && (
                              <div className="flex items-center gap-2 text-gray-500 group-hover:text-gray-900 transition-colors">
                                 <Mail className="w-3 h-3 text-orange-500/50" /> {emp.email}
                              </div>
                            )}
                            {emp.phone && (
                              <div className="flex items-center gap-2 text-gray-400">
                                 <Phone className="w-3 h-3 text-orange-500/30" /> {emp.phone}
                              </div>
                            )}
                        </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                        {emp.user ? (
                           <Badge className="bg-blue-50 text-blue-600 border-blue-100 font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg flex items-center gap-1.5 w-fit italic">
                              <UserCheck className="w-3 h-3" /> {emp.user.name}
                           </Badge>
                        ) : (
                           <span className="text-gray-300 font-bold italic opacity-50">NODE DISCONNECTED</span>
                        )}
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                           <Button variant="ghost" size="icon" className="rounded-xl hover:bg-blue-50 text-gray-300 hover:text-blue-600 transition-all">
                              <Edit className="w-4 h-4" />
                           </Button>
                           <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-600 transition-all">
                              <Trash2 className="w-4 h-4" />
                           </Button>
                        </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
