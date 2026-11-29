import { BsCircleFill } from "react-icons/bs";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import type { experience } from "../Activities";

function formatDate(value: string | null): string {
  if (!value) return "Present";

  const dayFirst = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const date = dayFirst
    ? new Date(Number(dayFirst[3]), Number(dayFirst[2]) - 1, Number(dayFirst[1]))
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

export default function BuildExperienceTrace({
  prop,
  index,
  size,
}: {
  prop: experience;
  index: number;
  size: number;
}) {
  const { establishment, activities } = prop;

  return (
    <div className="flex gap-2">
      <div className="flex flex-col items-center">
        <a href={establishment.siteURL} aria-label={establishment.name}>
          <Avatar>
            <AvatarImage src={establishment.profileURL} />
            <AvatarFallback>{establishment.name[0]}</AvatarFallback>
          </Avatar>
        </a>
        <div className="h-full w-0.5 bg-black" />
        {index === size - 1 && (
          <div className="h-0.5 w-[52%] self-end bg-black" />
        )}
      </div>
      <div className="w-full pt-1.5">
        <a href={establishment.siteURL}>{establishment.name}</a>
        {activities.map((activity) => (
          <div
            className="flex items-center justify-between gap-2"
            key={activity.id}
          >
            <div className="flex items-center gap-2">
              <span>
                <BsCircleFill className="h-1.5 w-1.5" />
              </span>
              <span>{activity.name.trim()}</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span>{formatDate(activity.startDate)}</span>
              <span>{formatDate(activity.endDate)}</span>
            </div>
          </div>
        ))}
        {index === size - 1 && (
          <div className="h-[0.8px] w-full -translate-x-2 bg-black" />
        )}
      </div>
    </div>
  );
}
