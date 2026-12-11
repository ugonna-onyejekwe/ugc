"use client"

import MobileNav from "./_components/mobile-nav"
import Logo from "@/components/ui/logo"
import { navlinks } from "./_libs/constants"
import Link from "next/link"
import { cn } from "cn"
import { usePathname } from "next/navigation"
import { appRoutes } from "@/lib/routes"

const Navbar = () => {
  const path = usePathname()

  return (
    <div className="sticky top-0 z-50 flex h-18 items-center justify-between gap-4 bg-background pr-[max(2.5%,calc((100%-80rem)/2))] shadow-xs">
      <Logo className="h-full w-fit" />

      <section className="pr">
        <section className="hidden items-center gap-4 xl:flex">
          <div className="flex cursor-pointer items-center !gap-x-5 text-sm font-medium">
            {navlinks.map((nav) => (
              <Link
                href={nav.href}
                key={nav.name}
                className={cn(
                  "text-muted-foreground transition-all hover:text-foreground",
                  path === nav.href && "text-secondary"
                )}
              >
                {nav.name}
              </Link>
            ))}
          </div>

          <section className="h-full cursor-pointer border-l pl-4">
            <Link
              href={appRoutes.contactUs}
              className={cn(
                "text-sm text-secondary",
                path === appRoutes.contactUs && "text-secondary"
              )}
            >
              Contact Us
            </Link>
          </section>
        </section>

        <MobileNav className="block xl:hidden" />
      </section>
    </div>
  )
}

export default Navbar
