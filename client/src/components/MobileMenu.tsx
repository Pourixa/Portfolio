import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ArrowBigRight, Menu } from "lucide-react";
export function MobileMenu() {
  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Menu className="" />} />
      <DrawerContent>
        <DrawerHeader className="grid grid-flow-col justify-between">
          <DrawerTitle>Menu</DrawerTitle>
          <DrawerClose render={<ArrowBigRight />} />
        </DrawerHeader>
        <div className="grid p-4 gap-2">
          <DrawerClose><a href="#about" className="text-2xl">About me</a></DrawerClose>
          <DrawerClose><a href="#projects" className="text-2xl">Projects</a></DrawerClose>
          <DrawerClose><a href="#experiences" className="text-2xl">Experiences</a></DrawerClose>
          <DrawerClose><a href="#educations" className="text-2xl">Educations</a></DrawerClose>
          <DrawerClose><a href="#certifications" className="text-2xl">Certifications</a></DrawerClose>
          <DrawerClose>
              <div className="size-full rounded-2xl bg-muted" />
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
