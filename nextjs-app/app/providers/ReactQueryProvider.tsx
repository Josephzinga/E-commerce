// app/providers/ReactQueryProvider.tsx
"use client";
import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  HydrationBoundary,
} from "@tanstack/react-query";

export default function ReactQueryProvider({
  children,
  dehydratedState,
}: {
  children: React.ReactNode;
  dehydratedState: unknown;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 1000 * 30, gcTime: 1000 * 60 * 5 },
        },
      })
  );

  // si Next a stringifié : JSON.parse ; sinon passe l'objet directement
  const parsed =
    typeof dehydratedState === "string"
      ? JSON.parse(dehydratedState)
      : dehydratedState;

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={parsed}>{children}</HydrationBoundary>
    </QueryClientProvider>
  );
}
