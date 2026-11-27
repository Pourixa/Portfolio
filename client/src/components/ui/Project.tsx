import { cn } from "cn";
import { buttonVariants } from "./button";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";
import { LiaGithub } from "react-icons/lia";

type project =  {screenShotSrc:string,name:string,githubURL:string,previewLink:string|null,summery:string}
export default function Project({prop}:{prop:project}) {
  return (
    <Card className="w-full border-2">
        <img src={prop.screenShotSrc} alt={prop.name} className="aspect-video w-full object-cover brightness-50"/>
        <CardHeader>
            <CardTitle>
                {prop.name}
            </CardTitle>
            <CardAction className="flex">
                {
                prop.previewLink &&  <a href={prop.githubURL} className={cn(buttonVariants({variant:"link"}))}>
                    Preview
                </a>}
                <a href={prop.githubURL} className={cn(
            buttonVariants({ variant: "default" }) +
              " bg-[#0D1117] flex justify-center hover:bg-[#374760]",
          )}>
                    <LiaGithub/>
                    GitHub
                </a>
            </CardAction>
        </CardHeader>
                    <CardFooter>
                        <CardDescription className="line-clamp-none">
                                        {prop.summery}
                                    </CardDescription>
                    </CardFooter>
    </Card>
  );
}