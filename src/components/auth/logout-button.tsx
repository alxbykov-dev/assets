"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const { data: session, status } = useSession();

  if (status !== "authenticated" || !session?.user) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="h-9 px-2.5 gap-2 hover:bg-secondary text-muted-foreground hover:text-foreground"
      title={`Выйти из ${session.user.email}`}
    >
      <LogOut className="w-4 h-4" />
      <span className="hidden sm:inline text-xs">Выйти</span>
    </Button>
  );
}
