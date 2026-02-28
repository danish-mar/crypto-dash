import React, { ReactNode } from "react";
import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => (
  <div className={cn("bg-[#151619] border border-[#141414] rounded-xl overflow-hidden", className)}>
    {children}
  </div>
);