import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import TermsOfUseDetails from "./_compoents/terms-of-use-details"

const TermsOfUsePage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Terms of <span className="text-secondary">Use</span>
            </Typography>
          </section>
        </Container>
      </section>

      <TermsOfUseDetails />
    </div>
  )
}

export default TermsOfUsePage
