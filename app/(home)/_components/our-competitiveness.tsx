import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { ourCompetitiveness } from "../_libs/constants"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { appRoutes } from "@/lib/routes"

const OurCompetitiveness = () => {
  return (
    <section className="py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Competitiveness
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          Why Global Companies{" "}
          <span className="text-secondary">Choose UGC?</span>
        </Typography>

        <section className="grid grid-cols-1 sm:mt-12 sm:grid-cols-2 md:grid-cols-4">
          {ourCompetitiveness.map((data) => (
            <div
              key={data.title}
              className={cn(
                "px-6 py-10",

                // 1 column: border-top on every item except first
                "max-sm:not-first:border-t",

                // 2 columns: border-left on every even item
                "sm:max-md:nth-[2n]:border-l",

                // 4 columns: border-left on every item except first
                "md:not-first:border-l"
              )}
            >
              <Typography variant="h3" className="text-center">
                {data.title}
              </Typography>
              <Typography variant="p" className="mt-2 text-center">
                {data.description}
              </Typography>
            </div>
          ))}
        </section>

        <Button
          variant={"ghost"}
          className="mt-5 flex justify-self-center rounded-none border-b-gray-200 text-secondary"
          asChild
        >
          <Link href={appRoutes.contactUs}>
            Learn more about us <ArrowRight />
          </Link>
        </Button>
      </Container>
    </section>
  )
}

export default OurCompetitiveness
