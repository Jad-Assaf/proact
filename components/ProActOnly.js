"use client";

import { usePathname } from "next/navigation";

export default function ProActOnly({ children }) {
  const pathname = usePathname();
  if (pathname === "/progate" || pathname?.startsWith("/progate/")) {
    return null;
  }

  return children;
}
