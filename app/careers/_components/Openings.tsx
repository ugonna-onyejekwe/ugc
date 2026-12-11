import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import Section1 from "./section-1"
import Section2 from "./section2"
import Section3 from "./section3"

const Openings = () => {
  return (
    <div className="bg-accent py-20">
      <Container>
        <div className="mb-10 text-center">
          <Typography
            variant="h2"
            className="mx-auto mt-4 max-w-3xl text-center"
          >
            Currently <span className="text-secondary">Open Positions</span>
          </Typography>
        </div>

        <div className="space-y-12">
          <Section1 />
          <Section2 />
          <Section3 />
        </div>
      </Container>
    </div>
  )
}

export default Openings
