import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { delay, motion } from "motion/react";

const NoProductAvailable = ({
  selectedTab,
  className,
}: {
  selectedTab: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center max-w-3xl mx-4 md:mx-8 justify-center py-10 min-h-80 space-y-4 text-center bg-border rounded-lg w-full mt-10",
        className
      )}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>
        <h2>No Product Available</h2>
      </motion.div>
      <motion.p
        className="text-sidebar-accent-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}>
        We&apos;re sorry, but there are no products matching on
        <span className="text-base font-semibold text-chart-3 px-1">
          {selectedTab}
        </span>
        criteria at the moment.
      </motion.p>
      <motion.div
        className="flex items-center space-x-2 text-chart-3"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}>
        <Loader2 className="w-4 h-4  animate-spin" />
        <span>We&apos;re restocking shortly</span>
      </motion.div>
      <motion.p
        className="text-sm text-sidebar-accent-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}>
        Please check back later or explore our other product categories.
      </motion.p>
    </div>
  );
};

export default NoProductAvailable;
