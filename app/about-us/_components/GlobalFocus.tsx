import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import Image from "next/image"
import React from "react"

const GlobalFocus = () => {
  return (
    <div className="py-20">
      <Container>
        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          Our global <span className="text-secondary">focus</span>
        </Typography>

        <section className="mx-auto mt-10 max-w-[900px]">
          <Image
            src={"/map.png"}
            alt="map"
            height={500}
            width={500}
            className="w-full"
          />
        </section>
      </Container>
    </div>
  )
}

export default GlobalFocus
