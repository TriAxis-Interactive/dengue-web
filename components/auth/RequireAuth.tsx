"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { getAuthToken, isMockMode } from "@/lib/api";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = React.useState(isMockMode());

  React.useEffect(() => {
    if (isMockMode() || pathname === "/login") {
      setReady(true);
      return;
    }
    if (!getAuthToken()) {
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Checking officer session…
      </div>
    );
  }

  return <>{children}</>;
}
