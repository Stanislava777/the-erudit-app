import { CardContent, type LearningCardProps } from "./card-content";

export function LessonCard(props: LearningCardProps) {
  return <CardContent {...props} badge="Lesson" variant="lesson" action="View lesson"/>;
}
