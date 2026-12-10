import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { ourMissionsAndVisions } from "../_libs/constants"

const OurMissionAndVision = () => {
  return (
    <div className="py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Mission & Vision
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          What <span className="text-secondary">drives us</span>
        </Typography>

        <section className="mx-auto mt-5 flex w-full max-w-[900px] items-center gap-6 max-sm:flex-col sm:mt-10">
          {ourMissionsAndVisions.map((data) => (
            <data key={data.title} className="border-x p-10">
              <Typography variant="h3">{data.title}</Typography>
              <Typography variant="p" className="mt-2">
                {data.description}
              </Typography>
            </data>
          ))}
        </section>
      </Container>
    </div>
  )
}

export default OurMissionAndVision
