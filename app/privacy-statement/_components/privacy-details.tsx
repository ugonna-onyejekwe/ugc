import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import Section1 from "./section1"
import Section2 from "./section2"
import Section3 from "./section3"
import Section4 from "./section-4"
import Section5 from "./section5"
import Section6 from "./section6"
import Section7 from "./section7"
import Section8 from "./section8"
import Section9 from "./section9"
import Section10 from "./section10"

const PrivacyDetails = () => {
  return (
    <div className="py-20">
      <Container>
        <Typography variant="p">
          UGC Technologies and Management Company Limited Privacy Statement
          <br />
          Last modified: March 24, 2015  
        </Typography>
        <Typography variant="p" className="mt-4">
          Your privacy is important to UGC Technologies and Management Company
          Limited (“UGC” or “we”) as is your trust in UGC’s products and
          services. We want you to know that the information you share with us
          will be treated with care. This Privacy Statement addresses what
          personal information we collect and how we handle the personal
          information shared with us.  
        </Typography>

        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Section7 />
        <Section8 />
        <Section9 />
        <Section10 />
      </Container>
    </div>
  )
}

export default PrivacyDetails
