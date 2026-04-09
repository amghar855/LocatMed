import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { SearchClient } from "./search-client";

export const metadata = {
  title: "Search Medications - LocatMed",
  description:
    "Search for medications and check their availability in Tangier.",
};

function SearchFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchFallback />}>
      <SearchClient />
    </Suspense>
  );
}
