import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { 
  Database, 
  Download, 
  Trash2, 
  HardDrive,
  Info,
  Archive,
  Save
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

export default async function BackupPage() {
  // Mock backup data for UI replication
  const backups = [
    { name: 'nineventory_backup_2024-04-17_10-30.sql', size: '2.4 MB', date: '2024-04-17 10:30:00' },
    { name: 'nineventory_backup_2024-04-16_09-15.sql', size: '2.3 MB', date: '2024-04-16 09:15:00' },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-20">
      <div className="space-y-1">
        <h1 className="text-3xl font-black font-heading tracking-tight italic text-gray-900">Backup Infrastructure</h1>
        <p className="text-gray-500 font-medium">Redundancy protocols and recovery state management.</p>
      </div>

      {/* Backup Primary Action */}
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-10 border-b border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-2">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-orange-50 rounded-lg">
                      <Database className="w-6 h-6 text-orange-600" />
                   </div>
                   <h3 className="text-xl font-black font-heading italic tracking-tighter text-gray-900">Secure Vault Backup</h3>
                </div>
                <p className="text-sm text-gray-500 font-medium max-w-md">
                    Initiate an immediate snapshot of the operational database. All relations and logs will be preserved in a secure SQL manifest.
                </p>
            </div>
            <Button className="h-14 px-8 bg-gradient-to-r from-[#FF6626] to-red-600 hover:from-[#E55B22] hover:to-red-700 text-white rounded-2xl shadow-xl shadow-orange-500/30 transition-all font-black uppercase tracking-widest text-xs gap-3 italic">
                <Save className="w-5 h-5" /> Execute Backup
            </Button>
        </div>

        <div className="px-10 py-6 bg-blue-50/50 dark:bg-blue-900/20">
            <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-xl">
                    <Info className="w-5 h-5 text-blue-600" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-black uppercase tracking-widest text-blue-700 italic">Backup manifest rules</p>
                    <ul className="text-sm text-blue-600/80 font-bold grid md:grid-cols-3 gap-4">
                        <li className="flex items-center gap-2">• SQL Format Standard</li>
                        <li className="flex items-center gap-2">• Timestamped Encrypt</li>
                        <li className="flex items-center gap-2">• Database: Nineventory</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>

      {/* Backup Registry */}
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-2xl shadow-gray-200/50">
        <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <div className="flex items-center gap-3">
               <Archive className="w-5 h-5 text-gray-400" />
               <h3 className="text-sm font-black font-heading uppercase tracking-widest text-gray-400 italic">Backup Repository</h3>
            </div>
            <Badge className="bg-gray-50 text-gray-400 border-gray-100 font-black">{backups.length} ARCHIVES</Badge>
        </div>
        
        <div className="overflow-x-auto">
          {backups.length === 0 ? (
            <div className="p-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto opacity-20">
                    <HardDrive className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">No repository snapshots found</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow className="border-none">
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">File Signature</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Magnitude</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">Execution Date</TableHead>
                  <TableHead className="px-8 py-5 font-black uppercase tracking-[0.2em] text-[10px] text-gray-400 text-right">Control</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="divide-y divide-gray-50">
                {backups.map((file, i) => (
                  <TableRow key={i} className="border-none hover:bg-gray-50 transition-colors group">
                    <TableCell className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <div className="p-2 bg-orange-50 rounded-xl">
                             <Database className="w-4 h-4 text-orange-600" />
                          </div>
                          <code className="text-xs font-black font-mono text-gray-700 group-hover:text-black transition-colors">{file.name}</code>
                       </div>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                       <Badge variant="outline" className="font-black text-[10px] tracking-widest border-gray-100 text-gray-400">{file.size}</Badge>
                    </TableCell>
                    <TableCell className="px-8 py-6">
                       <span className="text-gray-400 font-black text-[10px] uppercase tracking-widest">{formatDateTime(new Date(file.date))}</span>
                    </TableCell>
                    <TableCell className="px-8 py-6 text-right">
                       <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="rounded-xl hover:bg-green-50 text-gray-400 hover:text-green-600 transition-all">
                             <Download className="w-5 h-5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-600 transition-all">
                             <Trash2 className="w-5 h-5" />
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
