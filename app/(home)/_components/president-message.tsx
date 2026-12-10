import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import React from "react"

const PresidentMessage = () => {
  return (
    <Container className="py-20">
      <div className="flex items-center gap-10">
        <section className="relative hidden aspect-[3/4] flex-1 md:block">
          <Image
            src="/president-image.png"
            alt="President"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 0px"
            className="h-full w-full"
          />
        </section>

        <section className="flex-2">
          <Typography variant="h2" className="mx-auto mt-4">
            Message from the <span className="text-secondary">President</span>
          </Typography>

          <section className="mt-6 space-y-4">
            <Typography variant="p">
              In engineering; manufacturing; global advanced technologies,
              product and knowledge transfer and localization or domestication;
              and strategic management; UGC mission is to constantly keep its
              clients far ahead of their competition.
            </Typography>
            <Typography variant="p">
              Our corporate vision is to relentlessly set the global competitive
              standards by which the technological industrial sector is always
              measured. This corporate vision has positioned us as a global
              leader in the industry.
            </Typography>
          </section>

          <section className="mt-6">
            <h3 className="text-base font-semibold">Busty Okundaye</h3>
            <h3 className="text-base font-semibold text-secondary">
              Group CEO & President
            </h3>
          </section>
        </section>
      </div>
    </Container>
  )
}

export default PresidentMessage
