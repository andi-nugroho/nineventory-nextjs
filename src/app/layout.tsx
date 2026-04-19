import { DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { Suspense } from "react";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const instrumentSerif = Instrument_Serif({ 
  weight: "400",
  subsets: ["latin"], 
  variable: "--font-display" 
});

export const metadata = {
  title: "NINEVENTORY - Smart Inventory Management",
  description: "Optimalkan aset IT Anda dengan bantuan AI. Lacak, pinjam, dan analisis stok dengan mudah.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  }
};

import { AppProgressBarProvider } from "@/components/providers/ProgressBarProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${instrumentSerif.variable} font-sans antialiased bg-white dark:bg-neutral-950 text-slate-900 dark:text-neutral-50 transition-colors duration-300`}>
          <SessionProvider>
            <Suspense fallback={null}>
              <AppProgressBarProvider>
                {children}
              </AppProgressBarProvider>
            </Suspense>
          </SessionProvider>
      </body>
    </html>
  );
}

