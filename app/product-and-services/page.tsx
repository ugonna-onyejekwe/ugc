import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { products } from "./_libs/constants"
import Image from "next/image"

const ProductAndServicesPage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Global Products <span className="text-secondary">& Services</span>
            </Typography>

            <p className="text-base text-foreground">
              Explore our diverse range of products and services, designed to
              deliver value, solve challenges, and drive progress across
              industries.
            </p>
          </section>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {products.map((data, index) => (
            <div
              key={data.title}
              className="overflow-hidden rounded-2xl bg-background shadow-sm"
            >
              <div
                className="relative flex aspect-video items-center justify-center p-[10px] sm:aspect-square"
                style={{ background: data.bgColor }}
              >
                <Image
                  src={data.imgSrc}
                  alt={`product-image - ${index}`}
                  fill
                  className="rounded-2xl object-contain p-[10px]"
                  sizes="(min-width: 768px) 25vw, 100vw"
                />
              </div>

              <div className="p-4">
                <ul className="list-disc space-y-1 pl-6">
                  {data.list.map((li, index) => (
                    <Typography variant="li" key={index}>
                      {li}
                    </Typography>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Container>
      </section>
    </div>
  )
}

export default ProductAndServicesPage
