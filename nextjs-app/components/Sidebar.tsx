import { FC } from "react";
import { motion } from "motion/react";
import Logo from "./Logo";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { headerData } from "@/constants/indext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialMedia from "./SocialMedia";
import { useOutSideClick } from "@/hooks/useOutsideClick";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
const Sidebar: FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();
  const sidebarRef = useOutSideClick(
    onClose
  ) as React.RefObject<HTMLDivElement>;
  return (
    <div
      className={`fixed -top-5 -left-9 z-50 bg-muted-foreground/35 shadow-xl hoverEffect w-[100vh] h-[100vh] ${
        isOpen ? "translate-x-0" : "-translate-x-full "
      }`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        ref={sidebarRef}
        className="min-w-65 max-w-80 bg-secondary-foreground text-popover/90 p-10 border-r border-r-gray-200 gap-6 h-[100vh] !w-2/3 ">
        <div className="flex items-center justify-between mb-5">
          <button onClick={onClose}>
            <Logo className="text-secondary">Tulos</Logo>
          </button>
          <Button
            className="hover:text-chart-1 hoverEffect bg-accent-foreground"
            onClick={onClose}>
            <X />
          </Button>
        </div>

        <div className="flex flex-col gap-3.5 text-base font-semibold tracking-wide mb-6">
          {headerData?.map((item) => (
            <Link
              onClick={() => onClose()}
              key={item?.title}
              href={item?.href}
              className={`hover:text-muted-foreground text-muted hoverEffect relative group w-1/2  ${
                pathname === item?.href && "text-muted-foreground"
              }`}>
              {item.title}
            </Link>
          ))}
        </div>

        <SocialMedia />
      </motion.div>
    </div>
  );
};

export default Sidebar;
