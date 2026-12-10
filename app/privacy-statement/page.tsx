import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import PrivacyDetails from "./_components/privacy-details"

const PrivacyStatementPage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Privacy <span className="text-secondary">Statement</span>
            </Typography>
          </section>
        </Container>
      </section>

      <PrivacyDetails />
    </div>
  )
}

export default PrivacyStatementPage
