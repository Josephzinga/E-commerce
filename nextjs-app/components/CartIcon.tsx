"use client";
import useCartStore from "@/store";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import React from "react";

const CartIcon = () => {
  const items = useCartStore((s) => s.items);
  const itemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <Link href={"/cart"} className="group relative">
      <ShoppingBag className="w-5 h-5 group-hover:text-muted-foreground" />
      <span className="absolute -top-1 -right-1 bg-muted-foreground text-background h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
        {itemsCount}
      </span>
    </Link>
  );
};

export default CartIcon;
