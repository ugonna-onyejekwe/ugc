"use client"

import { cn } from "cn"
import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { navlinks } from "../_libs/constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { appRoutes } from "@/lib/routes"

type Props = {
  className: string
}

const MobileNav = ({ className }: Props) => {
  const [open, setIsOpen] = useState(false)
  const path = usePathname()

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

          <div>
            <div className="flex cursor-pointer flex-col items-start text-sm font-medium">
              {navlinks.map((nav) => (
                <Link
                  href={nav.href}
                  key={nav.name}
                  className={cn(
                    "w-full border-b px-4 py-4 text-muted-foreground transition-all hover:bg-accent hover:text-foreground",
                    path === nav.href && "text-secondary"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {nav.name}
                </Link>
              ))}
            </div>

            <section className="w-full cursor-pointer border-b border-b-secondary bg-secondary/5 px-4 py-4">
              <Link
                href={appRoutes.contactUs}
                className={cn(
                  "text-sm text-secondary",
                  path === appRoutes.contactUs && "text-secondary"
                )}
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </section>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default MobileNav
