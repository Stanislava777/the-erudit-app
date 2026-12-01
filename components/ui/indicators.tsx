import { CircleCheck, CirclePlay, LockKeyhole, RotateCw } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = {
  video: "bg-primary-100 text-primary-700",
  lesson: "bg-azure text-pomona",
  popular: "bg-blond text-neutral-800",
  featured: "bg-dust text-neutral-800",
};

export function Badge({ variant = "lesson", className, ...props }: ComponentProps<"span"> & { variant?: keyof typeof badgeVariants }) {
  return <span className={cn("inline-flex w-fit rounded-xs px-2 py-1 text-small font-semibold tracking-wide uppercase", badgeVariants[variant], className)} {...props}/>;
}

const statuses = {
  "In progress": [RotateCw, "text-primary-700"],
  Completed: [CircleCheck, "text-pomona"],
  "Now playing": [CirclePlay, "text-primary-700"],
  Locked: [LockKeyhole, "text-neutral-600"],
} as const;
export type Status = keyof typeof statuses;

export function StatusIndicator({ status }: { status: Status }) {
  const [Icon, color] = statuses[status];
  return <span className={cn("inline-flex items-center gap-1 text-small", color)}><Icon aria-hidden="true" size={14}/>{status}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, Math.round(value))) : 0;
  return <div className="flex items-center gap-4">
    <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 flex-1 overflow-hidden rounded-full bg-blond">
      <div className="h-full rounded-full bg-primary-500" style={{ width: `${percent}%` }}/>
    </div>
    <span className="shrink-0 text-small font-semibold text-pomona">{percent}% complete</span>
  </div>;
}
