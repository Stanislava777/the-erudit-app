import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary-500 text-white hover:bg-primary-600 data-[preview=hover]:bg-primary-600 disabled:bg-primary-200 disabled:text-neutral-600",
  secondary: "border-primary-500 bg-white text-primary-700 hover:bg-primary-100 data-[preview=hover]:bg-primary-100 disabled:border-primary-200 disabled:text-neutral-600",
  tertiary: "border-neutral-300 bg-white text-pomona hover:bg-neutral-100 data-[preview=hover]:bg-neutral-100 disabled:border-neutral-200 disabled:text-neutral-600",
  text: "text-primary-700 hover:bg-primary-100 data-[preview=hover]:bg-primary-100 disabled:text-neutral-600",
};

export function Button({ variant = "primary", preview, className, type = "button", ...props }: ComponentProps<"button"> & { variant?: ButtonVariant; preview?: "hover" }) {
  return <button type={type} data-preview={preview} className={cn(
    "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent px-4 text-body font-medium transition-colors motion-reduce:transition-none enabled:cursor-pointer disabled:cursor-not-allowed",
    variants[variant], className,
  )} {...props}/>;
}
