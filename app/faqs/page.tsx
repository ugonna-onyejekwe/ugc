import { Typography } from "@/components/ui/typography"

import Faqs from "./_components/faqs"
import Container from "@/components/ui/container"

const FaqsPage = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Frequently Asked <span className="text-secondary">Questions</span>
            </Typography>

            <p className="text-base text-foreground">
              {`We're always available to provide the answers and support your need. `}
            </p>
          </section>
        </Container>
      </section>

      <Faqs />
    </div>
  )
}

export default FaqsPage
