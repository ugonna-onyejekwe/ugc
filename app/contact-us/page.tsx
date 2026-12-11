import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import ContactUsForm from "./_components/ContactUsForm"

const ContactUs = () => {
  return (
    <div>
      {/* header */}
      <section className="bg-[url('/product-bg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
          <section className="relative z-10 mx-auto max-w-2xl py-32 text-center">
            <Typography variant="h1" className="py-5">
              Contact <span className="text-secondary">US</span>
            </Typography>

            <p className="text-base text-foreground">
              {`We're always available to provide the answers and support your need.`}
            </p>
          </section>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex gap-4 max-md:flex-col">
          <section className="flex-1 space-y-4">
            <section>
              <Typography
                variant="h3"
                className="mb-2 !text-base text-secondary"
              >
                World Headquarters & North American Operations
              </Typography>

              <Typography variant="p">
                100 West Big Beaver Road, Troy, Michigan 48084, USA.
              </Typography>

              <Typography variant="p">
                <b>e-Mail:</b> info@ugctechs.com
              </Typography>

              <Typography variant="p">
                <b>Phone:</b> (+1) 947 265 3052 
              </Typography>
            </section>

            <section>
              <Typography
                variant="h3"
                className="mb-2 !text-base text-secondary"
              >
                ​International Operations -- Asia & Pacific 
              </Typography>

              <Typography variant="p">
                Technology &  Management Operations
              </Typography>

              <Typography variant="p">
                Two Exchange Square, Hong Kong Central, Hong Kong.
              </Typography>

              <Typography variant="p">
                <b>e-Mail:</b> info@ugctechs.com
              </Typography>
            </section>

            <section>
              <Typography
                variant="h3"
                className="mb-2 !text-base text-secondary"
              >
                Financial Services Division
              </Typography>

              <Typography variant="p">33 Hua Yuan Shi Qiao Road</Typography>

              <Typography variant="p">
                Lujiazui Financial Zone, Pudong New Area, Shanghai, China.
              </Typography>

              <Typography variant="p">
                <b>e-Mail:</b> info@ugctechs.com
              </Typography>
            </section>

            <section>
              <Typography
                variant="h3"
                className="mb-2 !text-base text-secondary"
              >
                Engineering, Manufacturing & Technology / Transfer Division
              </Typography>

              <Typography variant="p">
                Zhangjiang High Tech Park, Zhangjiang, Pudong, Shanghai, China​.
              </Typography>

              <Typography variant="p">
                <b>e-Mail:</b> info@ugctechs.com
              </Typography>
            </section>

            <section>
              <Typography
                variant="h3"
                className="mb-2 !text-base text-secondary"
              >
                International Operations -- Africa & Middle East
              </Typography>

              <Typography variant="h3" className="!text-base">
                Technology &  Management Operations
              </Typography>

              <Typography variant="p">
                1679 Karimu Kotun Street, Victoria Island, Lagos, Nigeria.
              </Typography>

              <Typography variant="h3" className="mt-2 !text-base">
                Automobile Manufacturing Plant, Work-In-Peogress
              </Typography>

              <Typography variant="p">
                KM 32 Lekki-epe Expressway / Free Trade Zone, Lagos, Nigeria.​​​
              </Typography>

              <Typography variant="p">
                <b>e-Mail:</b> info@ugctechs.com
              </Typography>
            </section>
          </section>

          <section className="flex-1">
            <ContactUsForm />
          </section>
        </Container>
      </section>
    </div>
  )
}

export default ContactUs
