import { Product } from "@/sanity.types";
import { Button } from "./ui/button";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import useCardStore from "@/store";
import toast from "react-hot-toast";

interface Props {
  product: Product;
  className?: string;
}
const QuantityButtons = ({ product, className }: Props) => {
  const { addItem, getItemCount, removeItem } = useCardStore();
  const isOutOfStock = product?.stock == 0;
  const itemCount = getItemCount(product?._id);
  return (
    <div className={cn("flex items-center gap-1 text-base pb-1", className)}>
      <Button
        onClick={() => {
          removeItem(product?._id);
          if (itemCount > 1) {
            toast.success(
              `${product?.name?.substring(0, 15)}...  retirer avec succé`
            );
          } else {
            toast.success(
              `${product?.name?.substring(0, 15)}... Supprimer avec succé`
            );
          }
        }}
        variant="outline"
        size="icon"
        className="w-6 h-6">
        <Minus />
      </Button>
      <span className="font-semibold w-8 text-center text-muted-foreground">
        {itemCount}
      </span>
      <Button
        onClick={() => {
          addItem(product);
          toast.success(
            `${product?.name?.substring(0, 12)}... ajouter avec succé`
          );
        }}
        variant="outline"
        size="icon"
        className="w-6 h-6">
        <Plus />
      </Button>
    </div>
  );
};

export default QuantityButtons;
