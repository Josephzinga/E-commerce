import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: Props) => {
  return (
    <div className={cn("max-h-screen w-full px-4 md:px-10 lg:px-14 xl:px-18 2xl:px-20", className)}>{children}</div>
  );
};

export default Container;
