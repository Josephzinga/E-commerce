"use client";
import { headerData } from "@/constants/indext";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HeaderMenu = () => {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-5 text-lg capitalize font-semibold ">
      {headerData?.map((item) => (
        <Link
          key={item?.title}
          href={item?.href}
          className={`hover:text-muted-foreground text-sidebar-foreground hoverEffect relative group ${
            pathname === item?.href && "text-muted-foreground"
          }`}
        >
          {item.title}

          <span
            className={`absolute hoverEffect -bottom-0.5 group-hover:left-0 bg-muted-foreground right-1/2 w-0 h-0.5 group-hover:w-1/2 ${
              pathname === item?.href && "w-1/2 "
            }`}
          />
          <span
            className={`absolute hoverEffect -bottom-0.5 group-hover:right-0 bg-muted-foreground left-1/2 w-0 h-0.5 group-hover:w-1/2 ${
              pathname === item?.href && "w-1/2 "
            }`}
          />
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
