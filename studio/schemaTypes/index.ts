import { category } from "./category";
import { course } from "./course";
import { instructor } from "./instructor";
import { learningOutcome } from "./learningOutcome";
import { lesson } from "./lesson";
import { courseModule } from "./module";
import { resource } from "./resource";
import { video } from "./video";

export const schemaTypes = [
  course,
  courseModule,
  lesson,
  instructor,
  category,
  learningOutcome,
  resource,
  blockContent,
  video,
];
import { blockContent } from "./blockContent";
