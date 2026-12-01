import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Badge, StatusIndicator, type Status } from "@/components/ui/indicators";

export type LearningCardProps = {
  title: string;
  description: string;
  metadata: string;
  status?: Status;
  href?: string;
};

export function CardContent({ title, description, metadata, status, href, badge, variant, action, icon }: LearningCardProps & {
  badge: string;
  variant: "video" | "lesson" | "popular" | "featured";
  action: string;
  icon?: ReactNode;
}) {
  return <Card className="flex h-full flex-col gap-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Badge variant={variant}>{badge}</Badge>
      {status && <StatusIndicator status={status}/>}
    </div>
    <div className="flex flex-1 items-start gap-3">
      {icon}
      <div className="min-w-0 space-y-1">
        <h3 className="text-heading-3 text-pomona">{title}</h3>
        <p className="text-body text-neutral-600">{description}</p>
      </div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-2 text-small text-neutral-600">
      <span>{metadata}</span>
      {href && status !== "Locked" && <Link href={href} className="inline-flex min-h-11 items-center font-semibold text-primary-700 hover:underline">{action}</Link>}
    </div>
  </Card>;
}
