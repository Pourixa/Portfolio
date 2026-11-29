import Project from "./ui/Project";

const projects = [
  {name:"Game",
    screenShotSrc:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvW2jXorDcuGUNTFpAegqf0X6FfCi7FLF4WpZ4oyrwqA&s=10"
    ,githubURL:"g",
    previewLink:"d",
    summery:"kos dadi los gerefti zaneto gyidam jagh zadi jolosh abet omad gofti chera man chi begam azan jende"
  },  {name:"Game",
    screenShotSrc:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvW2jXorDcuGUNTFpAegqf0X6FfCi7FLF4WpZ4oyrwqA&s=10"
    ,githubURL:"s",
    previewLink:"d",
    summery:"kos dadi los gerefti zaneto gyidam jagh zadi jolosh abet omad gofti chera man chi begam azan jende"
  },  {name:"Game",
    screenShotSrc:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvW2jXorDcuGUNTFpAegqf0X6FfCi7FLF4WpZ4oyrwqA&s=10"
    ,githubURL:"d",
    previewLink:null,
    summery:"kos dadi los gerefti zaneto gyidam jagh zadi jolosh abet omad gofti chera man chi begam azan jende"
  }
]
export default function Projects() {
  return (
    <div className="p-2">
      <h1 className="text-center text-3xl">Projects</h1>
      <div id="projects" className="sm:grid sm:grid-cols-2 flex flex-col gap-2 justify-center items-center">
          {projects.map(project => <Project prop={project} key={project.githubURL}/>)}
      </div>
    </div>
  );
}