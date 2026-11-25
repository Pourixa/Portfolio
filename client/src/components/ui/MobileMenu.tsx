import { useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ArrowBigRight, Menu } from "lucide-react";

const menuLinks = [
  { href: "#about", label: "About Me" },
  { href: "#projects", label: "Projects" },
  { href: "#experiences", label: "Experience" },
  { href: "#educations", label: "Education" },
  { href: "#certifications", label: "Certifications" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen} swipeDirection="right">
      <DrawerTrigger aria-label="Open menu">
        <Menu aria-hidden="true" />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="grid grid-flow-col justify-between">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose aria-label="Close menu">
            <ArrowBigRight aria-hidden="true" />
          </DrawerClose>
        </DrawerHeader>
        <nav className="grid gap-2 p-4 text-center text-2xl">
          {menuLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
