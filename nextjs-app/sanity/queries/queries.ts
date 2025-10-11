import { defineQuery } from "next-sanity";
import { sanityFetch } from "../lib/live";

export const getProductBySlug = async (slug: string) => {
  const PRODUCT_BY_SLUG_QUERY = defineQuery(
    `*[_type == "product" && slug.current == $slug] | order(name asc) [0]`
  );

  try {
    const product = await sanityFetch({
      query: PRODUCT_BY_SLUG_QUERY,
      params: {
        slug,
      },
    });
    return product?.data || null;
  } catch (error) {
    console.error("Error fetching product by Slug :", error);
  }
};
export const getAllCategories = async () => {
  const CATEGORIES_QUERY = defineQuery(
    `*[_type == 'category'] | order(name asc)`
  );

  try {
    const categories = await sanityFetch({
      query: CATEGORIES_QUERY,
    });
    return categories?.data || [];
  } catch (error) {
    console.error("Error fetching AllCategories", error);
    return [];
  }
};
export const getProductsByVariant = async (variant: string) => {
  const QUERIY_VARIANT = defineQuery(
    `*[_type == "product" && variant == $variant] | order(name asc)`
  );

  try {
    const products = await sanityFetch({
      query: QUERIY_VARIANT,
      params: { variant },
    });
    return products?.data || [];
  } catch (error) {
    console.error("Error fetching Product by variant", error);
  }
};
