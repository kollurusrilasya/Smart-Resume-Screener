import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Animated progress bar. `tone` maps to score bands so callers don't
 * have to compute colors themselves (green/amber/blue by value).
 */
const toneMap = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

const Progress = React.forwardRef(
  ({ className, value = 0, tone = "primary", ...props }, ref) => (
    <div
      ref={ref}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-white/[0.06]", className)}
      {...props}
    >
      <motion.div
        className={cn("h-full rounded-full", toneMap[tone] ?? toneMap.primary)}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  )
);
Progress.displayName = "Progress";

export { Progress };
