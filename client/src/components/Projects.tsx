import Project from "./ui/Project";
import data from '../../../data/data.json'

const projects = data.Project;
export default function Projects() {
  return (
    <div className="p-2">
      <h1 className="text-center text-3xl">Projects</h1>
      <div id="projects" className="sm:grid sm:grid-cols-2 flex flex-col gap-2 p-2 justify-center items-center">
          {projects.map(project => <Project prop={project} key={project.githubURL}/>)}
      </div>
    </div>
  );
}