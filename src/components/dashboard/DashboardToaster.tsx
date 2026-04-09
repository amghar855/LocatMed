"use client";

import { Toaster } from "react-hot-toast";

export function DashboardToaster() {
  return (
    <Toaster
      position="bottom-center"
      toastOptions={{
        duration: 4500,
        style: {
          background: "#222a3d",
          color: "#dae2fd",
          border: "1px solid rgba(255,255,255,0.08)",
        },
        success: {
          iconTheme: { primary: "#4edea3", secondary: "#0b1326" },
        },
        error: {
          iconTheme: { primary: "#ffb4ab", secondary: "#0b1326" },
        },
      }}
    />
  );
}
