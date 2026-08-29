"use client";

import { type ReactNode, useEffect, useState } from "react";

export function ClientOnly({ children }: { children: ReactNode; fallback?: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-[50vh]" suppressHydrationWarning />;
  }

  return children;
}
