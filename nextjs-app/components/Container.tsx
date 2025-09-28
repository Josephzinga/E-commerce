import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: Props) => {
  return (
    <div
      className={cn(
        "max-w-screen-xl mx-auto px-4 flex items-center justify-center gap-7 text-gray-600 ",
        {
          /*"max-w-screen-xl w-full px-4 py-10 md:px-10 lg:px-14 xl:px-18 2xl:px-20" */
        },
        className
      )}>
      {children}
    </div>
  );
};

export default Container;
