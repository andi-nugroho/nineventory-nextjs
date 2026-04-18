import { Inter, Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/providers/SessionProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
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
      <body className={`${inter.variable} ${outfit.variable} ${dmSans.variable} font-sans antialiased bg-gray-50 dark:bg-gray-950 transition-colors duration-300`}>
          <SessionProvider>
            {children}
          </SessionProvider>
      </body>
    </html>
  );
}

