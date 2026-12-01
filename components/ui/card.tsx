import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<"article">) {
  return <article className={cn("min-w-0 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm sm:p-6", className)} {...props}/>;
}
