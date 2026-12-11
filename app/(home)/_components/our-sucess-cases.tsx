import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import { ourSuccessCases } from "../_libs/constants"
import Container from "@/components/ui/container"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const OurSuccessCases = () => {
  return (
    <section className="bg-accent py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Success Cases
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          UGC Automotive has over
          <br />
          <span className="text-secondary">
            32 years of global professional experience
          </span>
        </Typography>

        <div className="mx-auto mt-12 scrollbar-hide flex max-w-[900px] snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
          {ourSuccessCases.map((product) => (
            <div
              key={product.title}
              className="flex w-[280px] shrink-0 snap-start flex-col items-center"
            >
              <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-muted">
                <Image
                  src={product.imgSrc}
                  alt={product.title}
                  height={300}
                  width={300}
                  className="h-full w-full"
                />
              </div>

              <Typography
                variant="p"
                className="mt-3 text-center text-base font-medium text-foreground"
              >
                {product.title}
              </Typography>

              <Typography variant="p" className="mt-1 text-center">
                {product.shortDescription}
              </Typography>

              <Button variant={"ghost"} className="text-secondary" asChild>
                <Link href={product.href}>
                  Read more <ArrowRight />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default OurSuccessCases
