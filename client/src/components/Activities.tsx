import BuildExperienceTrace from "./ui/BuildActivityTrace";
export type activity = {
  activityName: string;
  startDate: Date;
  endDate: Date;
};
export type experience = {
  establishmentName: string;
  establishmentProfileURL: string;
  establishmentSite: string;
  activities: activity[];
};
const experiences: experience[] = [
  {
    establishmentName: "Université de Haute-Alsace",
    establishmentProfileURL:
      "https://www.uha.fr/fr/uha-1/organisation/facultes-iut-ecoles-d-ingenieurs-1/fsesj-faculte-des-sciences-economiques-sociales-et-juridiques-campus-fonderie.html",
    establishmentSite: "https://www.uha.fr",
    activities: [
      {
        activityName: "Licence Informatique",
        startDate: new Date("2025-09-01"),
        endDate: new Date("2028-06-30"),
      },
      {
        activityName: "Licence Informatique",
        startDate: new Date("2025-09-01"),
        endDate: new Date("2028-06-30"),
      },
      {
        activityName: "Licence Informatique",
        startDate: new Date("2025-09-01"),
        endDate: new Date("2028-06-30"),
      },
    ],
  },
  {
    establishmentName: "Learning Center",
    establishmentProfileURL: "/images/establishments/lc.png",
    establishmentSite: "https://learning-center.uha.fr",
    activities: [
      {
        activityName: "Digital Tutor",
        startDate: new Date("2026-08-17"),
        endDate: new Date("2027-09-30"),
      },
    ],
  },
  {
    establishmentName: "Microsoft",
    establishmentProfileURL: "/images/establishments/microsoft.png",
    establishmentSite: "https://www.microsoft.com",
    activities: [
      {
        activityName: "Software Engineering Intern",
        startDate: new Date("2025-06-01"),
        endDate: new Date("2025-08-31"),
      },
    ],
  },
  {
    establishmentName: "Conservatoire de Mulhouse",
    establishmentProfileURL: "/images/establishments/conservatoire.png",
    establishmentSite: "https://www.mulhouse.fr",
    activities: [
      {
        activityName: "Electric Guitar",
        startDate: new Date("2026-09-01"),
        endDate: new Date("2028-06-30"),
      },
    ],
  },
  {
    establishmentName: "Ubisoft",
    establishmentProfileURL: "/images/establishments/ubisoft.png",
    establishmentSite: "https://www.ubisoft.com",
    activities: [
      {
        activityName: "Game Developer",
        startDate: new Date("2024-03-01"),
        endDate: new Date("2025-02-28"),
      },
    ],
  },
];

export default function Experiences() {
  return (
    <div className="p-2 flex flex-col">
      <div className="p-2" id="experiences">
        <h1 className="text-center text-3xl">Work Experience</h1>
        {experiences.map((exp, idx) => (
          <BuildExperienceTrace
            prop={exp}
            index={idx}
            size={experiences.length}
          />
        ))}
      </div>
      <div className="p-2" id="educations">
        <h1 className="text-center text-3xl">Educations</h1>
        {experiences.map((exp, idx) => (
          <BuildExperienceTrace
            prop={exp}
            index={idx}
            size={experiences.length}
          />
        ))}
      </div>
    </div>
  );
}
