"use client";

import { getProductBySlug } from "@/sanity/helpers/queries";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
export function Query() {
  const searchParams = useSearchParams();
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Example params={searchParams} />
    </QueryClientProvider>
  );
}

function Example({ params }) {
  console.log(params);
  const { isPending, error, data } = useQuery({
    queryKey: ["repoData"],
    queryFn: () => {
      return getProductBySlug(params);
    },
  });

  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;

  return <div>{data?.name}</div>;
}
