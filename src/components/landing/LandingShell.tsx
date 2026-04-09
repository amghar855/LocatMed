"use client";

import { CustomCursor } from "./CustomCursor";

export function LandingShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CustomCursor />
      {children}
    </>
  );
}
