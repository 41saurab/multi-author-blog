import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const MasonryGrid = ({ children, className }: { children: ReactNode; className?: string }) => {
  return <div className={cn("pin-columns", className)}>{children}</div>;
};

export default MasonryGrid;
