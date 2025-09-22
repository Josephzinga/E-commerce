import { cn } from "@/lib/utils";

interface Props {
  amount: number | undefined;
  className?: string;
}
// pour formatter le prix en dollars
const PriceFormatter = ({ amount, className }: Props) => {
  const formattedPrice = new Number(amount).toLocaleString("en-US", {
    currency: "USD",
    style: "currency",
    minimumFractionDigits: 2,
  });

  return (
    <span
      className={cn(
        "text-sm font-semibold text-muted-foregroun font-family-roboto",
        className
      )}>
      {formattedPrice}
    </span>
  );
};

export default PriceFormatter;
