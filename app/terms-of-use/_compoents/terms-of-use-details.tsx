import Container from "@/components/ui/container"
import React from "react"
import TermsIntro from "./terms-intro"
import Section1 from "./Section1"
import Section2 from "./Section2"
import Section3 from "./section3"
import Section4 from "./section4"
import Section5 from "./ection-5"
import Section6 from "./section-6"
import Section7 from "./section-7"
import Section8 from "./section-8"
import Section9 from "./section-9"

const TermsOfUseDetails = () => {
  return (
    <div className="py-20">
      <Container>
        <div className="space-y-8">
          {/* Intro */}
          <TermsIntro />

          <Section1 />
          <Section2 />
          <Section3 />
          <Section4 />
          <Section5 />
          <Section6 />
          <Section7 />
          <Section8 />
          <Section9 />
        </div>
      </Container>
    </div>
  )
}

export default TermsOfUseDetails
