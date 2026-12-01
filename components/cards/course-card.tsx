import { CardContent, type LearningCardProps } from "./card-content";

export function CourseCard({ monogram = "V", ...props }: LearningCardProps & { monogram?: string }) {
  return <CardContent {...props} badge="Course" variant="popular" action="View course" icon={<span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-md bg-pomona font-display text-heading-2 text-blond">{monogram}</span>}/>;
}
