import { DM_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "NINEVENTORY - Smart Inventory Management",
  description: "Optimalkan aset IT Anda dengan bantuan AI. Lacak, pinjam, dan analisis stok dengan mudah.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${dmSans.variable} font-sans antialiased bg-white dark:bg-neutral-950 text-slate-900 dark:text-neutral-50 transition-colors duration-300`}>
          <SessionProvider>
            {children}
          </SessionProvider>
      </body>
    </html>
  );
}

