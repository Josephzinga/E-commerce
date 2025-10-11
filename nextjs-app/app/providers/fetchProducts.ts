import { client } from "@/sanity/client";
import { dehydrate, hydrate, QueryClient } from "@tanstack/react-query";

export async function fetchProducts(variant: string) {
  const queryClient = new QueryClient();
  const query = `*[_type == 'product' && variant == $variant ] | order(name asc)`;
  const params = { variant: variant.toLocaleLowerCase() };
  await queryClient.prefetchQuery({
    queryKey: ["products", variant],
    queryFn: async () => await client.fetch(query, params),
  });

  return dehydrate(queryClient);
}
