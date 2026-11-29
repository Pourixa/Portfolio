import { BsCircleFill } from "react-icons/bs";
import type { experience } from "../Activities";
import { Avatar,AvatarImage ,AvatarFallback} from "./avatar";


export default function BuildExperienceTrace({ prop , index , size  }: { prop: experience , index:number,size:number}) {
  return (
    <div className="flex gap-2">
      <div className="flex flex-col items-center">
        <a href={prop.establishmentSite}>
          <Avatar>
            <AvatarImage src={prop.establishmentProfileURL} />
              <AvatarFallback>{prop.establishmentName[0]}</AvatarFallback>
          </Avatar>
        </a>
          <div className="h-full w-0.5 bg-black"></div>
          {index == size - 1 && <div className="h-0.5 w-[52%] bg-black self-end"></div>}
      </div>
      <div className="pt-1.5 w-full ">
        <a href={prop.establishmentSite}>{prop.establishmentName}</a>
        {prop.activities.map((activity) => {
          return (
            <div className="flex items-center justify-between">
                <div className="flex gap-2 items-center">
                  <span><BsCircleFill className="w-1.5 h-1.5"/></span>
                  <span className="">{activity.activityName}</span>
                </div>
              <div className="flex items-center gap-2">
                <span>{activity.startDate.toLocaleDateString(undefined,{month:"short",year:"numeric"})}</span>                <span>{activity.endDate.toLocaleDateString(undefined,{month:"short",year:"numeric"})}</span>
              </div>
            </div>
          );
        })}
        {index == size - 1 && <div className="h-[0.8px] w-full -translate-x-2 bg-black"></div>}
      </div>
    </div>
  );
}
