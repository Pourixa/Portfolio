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
    <div id="projects" className="flex flex-col gap-2 p-2 justify-center items-center">  
    <h1 className="text-center text-3xl">Projects</h1>
        {projects.map(project => <Project prop={project} key={project.githubURL}/>)}
    </div>
  );
}