import MobileNav from "./_components/mobile-nav"
import Logo from "@/components/ui/logo"

const Navbar = () => {
  return (
    <div className="sticky top-0 flex h-18 items-center justify-between gap-4 border-b bg-background pr-[max(2.5%,calc((100%-80rem)/2))]">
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
