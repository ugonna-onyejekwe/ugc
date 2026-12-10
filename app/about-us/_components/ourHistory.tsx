import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { ourHistory } from "../_libs/constants"
import { Check } from "lucide-react"

const OurHistory = () => {
  return (
    <div className="bg-accent py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Mission & Vision
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          What <span className="text-secondary">drives us</span>
        </Typography>

        <section className="mx-auto mt-10 grid w-full max-w-[900px] grid-cols-1 gap-4 md:grid-cols-2">
          {ourHistory.map((data, index) => (
            <data key={index} className="flex items-center gap-2">
              <p className="flex size-7 items-center justify-center rounded-full border-2 border-secondary text-secondary">
                <Check size={12} />
              </p>
              <Typography
                variant="p"
                className="flex-1 text-sm text-foreground"
              >
                {data}
              </Typography>
            </data>
          ))}
        </section>
      </Container>
    </div>
  )
}

export default OurHistory
