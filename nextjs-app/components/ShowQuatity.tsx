"use client";
import useCartStore from "@/store";

import { ListOrdered } from "lucide-react";

const ShowQuatity = () => {
  return (
    <>
      <ListOrdered className="w-5 h-5 group-hover:text-muted-foreground" />
      <span className="absolute -top-1 -right-1 bg-muted-foreground text-background h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">
        0
      </span>
    </>
  );
};

export default ShowQuatity;
