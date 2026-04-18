"use client";

import { Printer, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrinterButton() {
  return (
    <div className="fixed bottom-8 right-8 no-print flex gap-2">
      <Button 
        onClick={() => window.print()} 
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg transition flex items-center gap-2 h-auto"
      >
        <Printer className="w-5 h-5" />
        Export as PDF
      </Button>
      <Button 
        onClick={() => {
          if (window.history.length > 1) {
            window.history.back();
          } else {
            window.close();
          }
        }} 
        className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-full shadow-lg transition h-auto"
      >
        <X className="w-5 h-5 mr-2" />
        Close
      </Button>
    </div>
  );
}
