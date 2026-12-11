import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import { productAndServices } from "../_libs/constants"
import Link from "next/link"
import { appRoutes } from "@/lib/routes"

const ProductAndServices = () => {
  return (
    <section className="bg-accent py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Products & Services
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          We bring expertise and technology together to shape a{" "}
          <span className="text-secondary">
            smarter, more connected future.
          </span>
        </Typography>

        <div className="mx-auto mt-12 scrollbar-hide flex max-w-[900px] snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
          {productAndServices.map((product) => (
            <div
              key={product.title}
              className="flex w-[280px] shrink-0 snap-start flex-col items-center"
            >
              <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-muted">
                <Image
                  src={product.imgSrc}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              <Typography
                variant="p"
                className="mt-3 text-center text-sm font-medium text-foreground"
              >
                {product.title}
              </Typography>
            </div>
          ))}
        </div>

        <Typography
          variant="p"
          className="text-center font-semibold text-foreground"
        >
          Comprehensive technology solutions.{" "}
          <Link href={appRoutes.products} className="text-secondary underline">
            Eplore!
          </Link>
        </Typography>
      </Container>
    </section>
  )
}

export default ProductAndServices
