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
  const sidebarRef = useOutSideClick<HTMLDivElement>(onClose);
  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 bg-muted-foreground/35  shadow-xl hoverEffect w-full ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        ref={sidebarRef}
        className="min-w-72 max-w-96 bg-secondary-foreground text-popover/90 h-full p-10 border-r border-r-card gap-6 ">
        <div className="flex items-center justify-between mb-5">
          <button onClick={onClose}>
            <Logo className="text-secondary  ">Tulos</Logo>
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
