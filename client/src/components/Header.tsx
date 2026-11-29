import { User } from "lucide-react";
import { MobileMenu } from "./ui/MobileMenu";

export default function Header() {
  return (
    <header className="z-999 flex p-2 sticky top-0 bg-background justify-between border-b-2 ">
        <User/>
        <MobileMenu/>
    </header>
  );
}