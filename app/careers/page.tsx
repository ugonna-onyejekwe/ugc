import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import Openings from "./_components/Openings"

const CareersPage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Job <span className="text-secondary">Opportunities</span>
            </Typography>

            <p className="text-base text-foreground">
              {`UGC Technologies Group operates in major countries globally where its clients have manufacturing facilities.  A career at UGC Technologies offers a chance to develop professionally in an increasingly competitive global environment. `}
            </p>
          </section>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Typography variant="p">
            As a world leading provider of engineering, technology and knowledge
            transfer, product localization or domestication and strategic
            management professional services, UGC Technologies furnishes its
            global and multi-national clients with unsurpassed tactics and
            strategies on innovative manufacturing and strategic management
            operations.  This is particularly so in the areas of global
            automotive manufacturing, quality, production controls and
            logistics, supplier development and management, strategy, change and
            implementation management, finance and strategic management.  The
            organization offers challenging and rewarding careers globally in
            diverse business management and technical fields.  Ours is the place
            you belong if you crave international or global experience.  We
            provide long-term opportunities out of your comfort zones or home
            countries: overseas.  The organization has also competitively worked
            with Capital Investments Banks and Private Equity Firms on Wall
            Street, New York, USA, to accelerate the flow of Foreign Direct
            Investments (FDIs) into Asia.  
          </Typography>
        </Container>
      </section>

      <Openings />
    </div>
  )
}

export default CareersPage
