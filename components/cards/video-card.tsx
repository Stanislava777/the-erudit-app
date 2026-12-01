import { CardContent, type LearningCardProps } from "./card-content";

export function VideoCard({ startLabel, ...props }: LearningCardProps & { startLabel?: string }) {
  return <CardContent {...props} badge="Video" variant="video" action={startLabel ? `Watch from ${startLabel}` : "Watch video"}/>;
}
