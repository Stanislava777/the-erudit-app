import { FileText } from "lucide-react";
import { CardContent, type LearningCardProps } from "./card-content";

export function ResourceCard(props: LearningCardProps) {
  return <CardContent {...props} badge="Resource" variant="featured" action="Open resource" icon={<span className="grid size-10 shrink-0 place-items-center rounded-sm bg-dust-soft text-neutral-800"><FileText size={20} aria-hidden="true"/></span>}/>;
}
