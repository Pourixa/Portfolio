import { User } from "lucide-react";
import { MobileMenu } from "./ui/MobileMenu";

export default function Header() {
  return (
    <header className="flex p-2 sticky justify-between border-b-2 ">
        <User/>
        <MobileMenu/>
    </header>
  );
}