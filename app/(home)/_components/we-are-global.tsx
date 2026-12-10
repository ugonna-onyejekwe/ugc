import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import { countryFlags } from "../_libs/constants"
import Container from "@/components/ui/container"

const WeAreGlobal = () => {
  return (
    <div className="bg-accent py-20">
      <Container>
        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          We Are <span className="text-secondary">Global</span>
        </Typography>

        <div className="mt-12 scrollbar-hide flex snap-x snap-mandatory justify-center gap-6 overflow-x-auto">
          {countryFlags.map((country, index) => (
            <div key={`${country.name}-${index}`}>
              <div className="mx-4 flex h-26 w-46 shrink-0 items-center justify-center">
                <Image
                  src={country.logo}
                  alt={country.name}
                  width={144}
                  height={64}
                  className="h-full w-full rounded-2xl bg-red-500"
                />
              </div>

              <Typography
                variant="p"
                className="mt-1 text-center text-sm font-medium text-foreground uppercase"
              >
                {country.name}
              </Typography>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default WeAreGlobal
