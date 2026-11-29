import BuildExperienceTrace from "./ui/BuildActivityTrace";
import data from "../../../data/data.json";

export type activity = (typeof data.Activity)[number];

export type experience = {
  establishment: (typeof data.Establishment)[number];
  activities: activity[];
};

function dateValue(value: string): number {
  const dayFirst = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const date = dayFirst
    ? new Date(Number(dayFirst[3]), Number(dayFirst[2]) - 1, Number(dayFirst[1]))
    : new Date(value);

  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function getExperiences(type: "JOB" | "STUDY"): experience[] {
  const grouped = new Map<number, experience>();

  data.Activity.filter((item) => item.type === type).forEach((item) => {
    const establishment = data.Establishment.find(
      (entry) => entry.id === item.establishmentID,
    );

    if (!establishment) return;

    const group = grouped.get(establishment.id);
    if (group) {
      group.activities.push(item);
    } else {
      grouped.set(establishment.id, { establishment, activities: [item] });
    }
  });

  return [...grouped.values()]
    .map((group) => ({
      ...group,
      activities: [...group.activities].sort(
        (a, b) =>
          Number(a.endDate !== null) - Number(b.endDate !== null) ||
          dateValue(b.startDate) - dateValue(a.startDate),
      ),
    }))
    .sort(
      (a, b) =>
        Number(!a.activities.some((item) => item.endDate === null)) -
          Number(!b.activities.some((item) => item.endDate === null)) ||
        Math.max(...b.activities.map((item) => dateValue(item.startDate))) -
          Math.max(...a.activities.map((item) => dateValue(item.startDate))),
    );
}

const jobs = getExperiences("JOB");
const studies = getExperiences("STUDY");

export default function Experiences() {
  return (
    <div className="flex flex-col p-2">
      <section className="p-2" id="experiences">
        <h1 className="text-center text-3xl">Work Experience</h1>
        {jobs.map((exp, idx) => (
          <BuildExperienceTrace
            key={exp.establishment.id}
            prop={exp}
            index={idx}
            size={jobs.length}
          />
        ))}
      </section>
      <section className="p-2" id="educations">
        <h1 className="text-center text-3xl">Educations</h1>
        {studies.map((exp, idx) => (
          <BuildExperienceTrace
            key={exp.establishment.id}
            prop={exp}
            index={idx}
            size={studies.length}
          />
        ))}
      </section>
    </div>
  );
}
