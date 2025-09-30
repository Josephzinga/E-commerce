"use client";

import { Loader2, Search, X } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { client } from "@/sanity/client";
import { Product } from "@/sanity.types";
import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/image";
import PriceView from "./PriceView";
import AddToCartButton from "./AddToCartButton";
import { useDebounce } from "@/hooks/useDebouce";

const SearchBar = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const debounceSearch = useDebounce(search, 400);

  const fetchProducts = useCallback(async () => {
    if (!debounceSearch || debounceSearch.trim().length === 0) {
      setProducts([]);
      return;
    }
    setLoading(true);

    try {
      const query = `*[_type == "product" && lower(name) match $searchTerm ] | order(name asc)`;
      const params = {
        searchTerm: `${debounceSearch.toLocaleLowerCase().trim()}*`,
      };
      const response = await client.fetch(query, params);
      setProducts(response);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [debounceSearch]);

  useEffect(() => {
    fetchProducts();
  }, [debounceSearch, fetchProducts]);

  return (
    <Dialog
      open={showSearch}
      onOpenChange={(open) => {
        setShowSearch(open);
        if (!open) setSearch(""); // réinitialiser quand on ferme
      }}>
      <DialogTrigger>
        <Search className="w-5 h-5 hover:text-muted-foreground hoverEffect" />
      </DialogTrigger>

      <DialogContent className="max-w-5xl min-h-[90vh] max-h-[90vh] flex flex-col overflow-hidden">
        <DialogHeader>
          <DialogTitle className="mb-1">
            Barre de recherche de produits
          </DialogTitle>
          <form
            className="relative"
            onSubmit={(e) => {
              e.preventDefault();
              setSearch("");
            }}>
            <Input
              placeholder="Recherchez votre produit ici..."
              className="flex-1 rounded-md py-5"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <X
                onClick={() => setSearch("")}
                className="w-4 h-4 absolute top-3 right-11 cursor-pointer hover:text-red-600 hoverEffect"
              />
            )}

            <button
              type="submit"
              disabled={loading}
              className={`absolute right-0 top-0 w-10 h-full flex items-center justify-center rounded-r-md hover:bg-slate-800 hover:text-slate-100 hoverEffect ${
                search ? "bg-slate-800 text-slate-100" : "bg-gray-800/10"
              }`}>
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </form>
        </DialogHeader>

        <div className="w-full h-full overflow-y-scroll border border-border rounded-md">
          <div>
            {loading ? (
              <p className="flex items-center justify-center px-6 py-10 gap-2 text-center text-violet-500 font-semibold">
                <Loader2 className="w-5 h-5 animate-spin" /> Recherche en
                cours...
              </p>
            ) : products.length ? (
              products.map((product: Product) => (
                <div
                  key={product._id}
                  className="bg-white overflow-hidden border-b border-b-border last:border-b-0">
                  <div className="flex items-center p-1">
                    <Link
                      className="h-20 w-20 md:h-24 md:w-24 flex-shrink-0 border border-gray-600 rounded-md overflow-hidden group"
                      onClick={() => setShowSearch(false)}
                      href={{
                        pathname: `/product/${product?.slug?.current}`,
                      }}>
                      {product?.images && (
                        <Image
                          width={200}
                          height={200}
                          alt={product?.slug?.current || "Image du produit"}
                          src={urlFor(product?.images[0]).url()}
                          className="object-cover object-center w-full h-full group-hover:scale-110 hoverEffect"
                        />
                      )}
                    </Link>

                    <div
                      className="px-4 py-2 flex-grow"
                      onClick={() => setShowSearch(false)}>
                      <Link
                        href={{
                          pathname: `/product/${product?.slug?.current}`,
                        }}>
                        <h3 className="text-sm md:text-lg font-semibold text-gray-800 line-clamp-1">
                          {product?.name}
                        </h3>
                        <p className="text-sm text-gray-600 line-clamp-1">
                          {product?.intro}
                        </p>
                      </Link>
                      <PriceView
                        price={product?.price}
                        discount={product?.discount}
                        className="md:text-lg"
                      />
                    </div>
                    <div className="w-30 mt-1 ">
                      <AddToCartButton product={product} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 font-semibold tracking-wide">
                {search ? (
                  <p>
                    Aucun résultat ne correspond au mot-clé{" "}
                    <span className="underline text-rose-600">{search}</span>.
                    Veuillez essayer autre chose.
                  </p>
                ) : (
                  <DialogDescription className="text-emerald-600 flex items-center justify-center gap-1">
                    <Search className="h-5 w-5" /> Recherchez et explorez vos
                    produits sur Tulos.
                  </DialogDescription>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchBar;
