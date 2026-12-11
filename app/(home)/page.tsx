import { Button } from "@/components/ui/button"
import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { ArrowRight } from "lucide-react"
import Partners from "./_components/partners"
import ProductAndServices from "./_components/product-and-services"
import PresidentMessage from "./_components/president-message"
import OurSuccessCases from "./_components/our-sucess-cases"
import CTASection from "./_components/cta-section"
import OurCompetitiveness from "./_components/our-competitiveness"
import WeAreGlobal from "./_components/we-are-global"
import Link from "next/link"
import { appRoutes } from "@/lib/routes"

export default function Page() {
  return (
    <div>
      {/* header */}
      <section className="relative bg-[url('/hero-bg.png')] bg-cover bg-center bg-no-repeat">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />

        <Container>
          <section className="relative z-10 max-w-xl py-32">
            <p className="text-base text-white">Welcome To</p>

            <Typography variant="h1" className="py-5 text-white">
              UGC Technologies
              <br />
              Group of Companies
            </Typography>

            <p className="text-base text-white/90">
              Redefining possibilities through technology, powering progress
              across industries, and building smarter solutions for tomorrow.
            </p>

            <Button variant="secondary" className="mt-6" asChild>
              <Link href={appRoutes.products}>
                Explore Our Products & Services
                <ArrowRight />
              </Link>
            </Button>
          </section>
        </Container>
      </section>

      {/* partners */}
      <Partners />

      {/* Our Products & Services */}
      <ProductAndServices />

      {/* Message from the President */}
      <PresidentMessage />

      {/* Our Success Cases */}
      <OurSuccessCases />

      {/* CTA section */}
      <CTASection />

      {/* Our competitiveness */}
      <OurCompetitiveness />

      {/* we are global */}

      <WeAreGlobal />
    </div>
  )
}
