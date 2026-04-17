import Link from "next/link";
import { auth, signOut } from "@/auth";
import { CartIcon } from "./CartIcon";
import { Button } from "@/components/ui/button";

export async function Header() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white/80 backdrop-blur-md px-6 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Mobile menu could go here */}
        <h2 className="text-lg font-bold font-heading lg:hidden tracking-tight text-primary">NINEVENTORY</h2>
      </div>

      <div className="flex items-center gap-4">
        {session?.user?.role === "USER" && <CartIcon />}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 hidden md:inline-block">
            {session?.user?.name || session?.user?.email}
          </span>
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <Button variant="outline" size="sm">
              Keluar
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
