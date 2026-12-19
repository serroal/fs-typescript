import { assertNever } from "../helpers";
import type { CoursePart } from "../types";

interface PartProps {
  coursePart: CoursePart;
}

const Part = ({ coursePart }: PartProps) => {
  switch (coursePart.kind) {
    case "basic":
      return (
        <p>
          <strong>
            {coursePart.name} {coursePart.exerciseCount}
          </strong>
          <br />
          <i>{coursePart.description}</i>
        </p>
      );
    case "background":
      return (
        <p>
          <strong>
            {coursePart.name} {coursePart.exerciseCount}
          </strong>
          <br />
          <i>{coursePart.description}</i>
          <br />
          material: {coursePart.backgroundMaterial}
        </p>
      );
    case "group":
      return (
        <p>
          <strong>
            {coursePart.name} {coursePart.exerciseCount}
          </strong>
          <br />
          project exercises {coursePart.groupProjectCount}
        </p>
      );
    case "special":
      return (
        <p>
          <strong>
            {coursePart.name} {coursePart.exerciseCount}
          </strong>
          <br />
          <i>{coursePart.description}</i>
          <br />
          required skills: {coursePart.requirements.join(", ")}
        </p>
      );
    default:
      return assertNever(coursePart);
  }
};

export default Part;
