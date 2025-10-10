"use client";

import { Product } from "@/sanity.types";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import QuantityButtons from "./QuantityButton";
import PriceFormatter from "./PriceFormatter";
import useCardStore from "@/store";
import toast from "react-hot-toast";

interface Props {
  className?: string;
  product: Product;
}
const AddToCartButton = ({ product, className }: Props) => {
  const { addItem, getItemCount } = useCardStore();
  const itemCount = getItemCount(product?._id);
  const isOutOfStock = product?.stock == 0;
  return (
    <div className="w-full h-12 flex items-end ">
      {itemCount ? (
        <div className="w-full text-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Quantity</span>
            <QuantityButtons product={product} />
          </div>
          <div className="flex items-center justify-between border-t pt-1">
            <span className="text-sm font-semibold">Subtotal</span>
            <PriceFormatter
              amount={product?.price ? product?.price * itemCount : 0}
            />
          </div>
        </div>
      ) : (
        <Button
          onClick={() => {
            addItem(product);
            toast.success(
              `${product?.name?.substring(0, 15)}... ajouter avec succés`
            );
          }}
          className={cn(
            "w-full bg-transparent text-muted-foreground shadow-none border border-border font-semibold tracking-wide hover:text-white hoverEffect font-family-roboto text-sm",
            className
          )}>
          Add to cart
        </Button>
      )}
    </div>
  );
};

export default AddToCartButton;
