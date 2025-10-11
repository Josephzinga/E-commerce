import { productType } from "@/constants/indext";
import { Repeat } from "lucide-react";

interface Props {
  selectedTab: string;
  onTabSelect: (tab: string) => void;
}

const HomeTabbar = ({ selectedTab, onTabSelect }: Props) => {
  return (
    <div className="flex items-center justify-center w-full gap-1.5 text-sm font-semibold no-scrollbar overflow-x-scroll md:overflow-x-hidden">
      <div className="flex items-center justify-center-safe w-full gap-1.5 px-10 md:px-0 mx-20 md:mx-0">
        {productType?.map((item) => (
          <button
            key={item?.title}
            onClick={() => onTabSelect(item?.value)}
            className={`border border-border px-4 my-1.5 md:px-6 md:py-1.5 rounded-full hover:text-secondary hover:bg-muted-foreground hoverEffect ${selectedTab === item?.value && "bg-muted-foreground text-secondary"}`}>
            {item?.title}
          </button>
        ))}
        <button className="border border-border p-2 rounded-full hover:text-secondary hover:bg-muted-foreground hoverEffect">
          <Repeat className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default HomeTabbar;
