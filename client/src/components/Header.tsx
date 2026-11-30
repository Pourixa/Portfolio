import { MobileMenu } from "./ui/MobileMenu";
import logoUrl from "../../../data/logo.png";
import { Avatar, AvatarImage } from "./ui/avatar";
export const menuLinks = [
  { href: "#about", label: "About Me" },
  { href: "#projects", label: "Projects" },
  { href: "#experiences", label: "Experience" },
  { href: "#educations", label: "Education" },
];

export default function Header() {
  return (
    <header className="z-999 flex p-2 sticky top-0 bg-background items-center justify-between border-b-2">
        <Avatar size={"lg"} className={"after:border-none"}>
          <AvatarImage src={logoUrl}/>
        </Avatar>
        <nav className="hidden md:flex w-1/2 justify-between">
          {menuLinks.map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <MobileMenu/>
    </header>
  );
}