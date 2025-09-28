import Link from "next/link";
import {
  TooltipProvider,
  TooltipTrigger,
  Tooltip,
  TooltipContent,
} from "./ui/tooltip";
import { Facebook, Github, Linkedin, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";

interface SocialMediaProps {
  className?: string;
  iconClassName?: string;
  tooltipClassNampe?: string;
}

const socialLink = [
  {
    title: "Youtube",
    href: "https://www.youtube.com",
    icon: <Youtube className="h-5 w-5" />,
  },
  {
    title: "Github",
    href: "https://www.github.com",
    icon: <Github className="h-5 w-5" />,
  },
  {
    title: "Linkedin",
    href: "https://www.linkedin.com",
    icon: <Linkedin className="h-5 w-5" />,
  },
  {
    title: "Facebook",
    href: "https://www.facebook.com",
    icon: <Facebook className="h-5 w-5" />,
  },
];
const SocialMedia = ({
  className,
  iconClassName,
  tooltipClassNampe,
}: SocialMediaProps) => {
  return (
    <TooltipProvider>
      <div
        className={cn("flex items-center justify-center gap-3.5 ", className)}>
        {socialLink?.map((item) => (
          <Tooltip key={item.title}>
            <TooltipTrigger asChild>
              <Link
                href={item.href}
                className={cn(
                  "p-2 border border-border rounded-full hover:border-muted-foreground hover:text-secondary",
                  iconClassName
                )}>
                {item.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent
              className={cn(
                "bg-secondary text-muted-foreground font-semibold",
                tooltipClassNampe
              )}>
              {item.title}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default SocialMedia;
