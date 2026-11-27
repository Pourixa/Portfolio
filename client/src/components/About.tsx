import { LiaGithub, LiaLinkedin } from "react-icons/lia";
import { buttonVariants } from "./ui/button";
import { cn } from "cn";
import { Mail } from "lucide-react";

export default function About() {
  return (
    <div className="grid gap-2 p-2" id="about">
      <h1 className="text-center text-3xl">About Me</h1>
      <div className="mx-auto max-w-prose space-y-3 leading-relaxed">
        <p>
          {"Hello, I’m {name}! I’m based in {location}, and my work focuses on {field}. I first got interested in this area when {what sparked your interest}. These days, I’m working on {project}, which helps {audience} with {problem}."}
        </p>
        <p>
          {"One part of that project I’ve especially enjoyed is {favorite part of the work}. Outside of work, you’ll usually find me {hobby or activity}. If you’re interested in {shared interest or collaboration}, I’d love to hear from you."}
        </p>
      </div>
      <div className="flex justify-around">
        <a
          className={
            cn(buttonVariants({ variant: "default" })) +
            " bg-[#0077B5] flex justify-center"
          }
        >
          <LiaLinkedin />
          LinkedIn
        </a>
        <a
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
        >
          <Mail />
          Email
        </a>
        </div>
    </div>
  );
}
