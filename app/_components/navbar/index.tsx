import MobileNav from "./_components/mobile-nav"
import Logo from "@/components/ui/logo"

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 flex h-18 items-center justify-between gap-4 bg-background pr-[max(2.5%,calc((100%-80rem)/2))] shadow-xs">
      <Logo
        // src={"/logo.png"}
        className="h-full w-fit"
      />

      <section className="pr">
        <section className="hidden md:block">navlist</section>
        <MobileNav className="block md:hidden" />
      </section>
    </div>
  )
}

export default Navbar
