import { LiaGithub, LiaLinkedin } from "react-icons/lia";
import { buttonVariants } from "./ui/button";
import { cn } from "cn";
import { Mail } from "lucide-react";
import data from '../../../data/data.json'
const config = data.Config[0]
export default function About() {
  return (
    <div className="grid gap-2 p-2" id="about">
      <h1 className="text-center text-3xl">About Me</h1>
      <div className="mx-auto max-w-prose space-y-3 leading-relaxed">
        <p>
          {config.about}
        </p>
      </div>
      <div className="flex justify-around">
        <a
        href={config.linkedin}
          className={
            cn(buttonVariants({ variant: "default" })) +
            " bg-[#0077B5] flex justify-center"
          }
        >
          <LiaLinkedin />
          LinkedIn
        </a>
        <a
          href={config.github}
          className={cn(
            buttonVariants({ variant: "default" }) +
              " bg-[#0D1117] flex justify-center hover:bg-[#374760]",
          )}
        >
          <LiaGithub />
          GitHub
        </a>
        <a
          className={cn(
            buttonVariants({ variant: "default" }) +
              " bg-[#EA4335] flex justify-center hover:bg-[#af3429]",
          )}
        href={`mailto:${config.email}`}>
          <Mail />
          Email
        </a>
        </div>
    </div>
  );
}
