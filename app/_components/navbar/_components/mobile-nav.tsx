"use client"

import { cn } from "cn"
import { useState } from "react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react"

type Props = {
  className: string
}

const MobileNav = ({ className }: Props) => {
  const [open, setIsOpen] = useState(false)

  return (
    <div className={cn(className, "")}>
      <Sheet open={open} onOpenChange={setIsOpen}>
        <SheetTrigger>
          <Menu size={20} />
        </SheetTrigger>
        <SheetContent>
          <SheetHeader className="sr-only">
            <SheetTitle className="sr-only">Mobile Nav list</SheetTitle>
          </SheetHeader>

          <div>nav list</div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNav
