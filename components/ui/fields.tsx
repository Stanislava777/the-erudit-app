import { ChevronDown, Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const fieldClass = "h-11 w-full rounded-md border border-neutral-300 bg-white px-4 text-body text-pomona placeholder:text-neutral-600";

export function SearchInput({ className, iconClassName, ...props }: Omit<ComponentProps<"input">, "type"> & { "aria-label": string; iconClassName?: string }) {
  return <div className="relative min-w-0">
    <Search size={16} aria-hidden="true" className={cn("pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-600", iconClassName)}/>
    <input {...props} type="search" className={cn(fieldClass, "pl-11", className)}/>
  </div>;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return <div className="relative min-w-0">
    <select className={cn(fieldClass, "appearance-none pr-10", className)} {...props}>{children}</select>
    <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-600"/>
  </div>;
}
