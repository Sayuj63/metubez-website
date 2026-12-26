"use client";

import { openMeTubez } from "@/lib/openMeTubez";

export default function WatchButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={openMeTubez} className={className}>
      {children}
    </button>
  );
}
