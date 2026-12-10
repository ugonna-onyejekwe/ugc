import Container from "@/components/ui/container"
import Image from "next/image"
import React from "react"
import {
  majorWesternClients,
  majorWesternClientsLogo,
} from "../_libs/constants"
import { Typography } from "@/components/ui/typography"

const SelectedUGCMajorWesternClients = () => {
  return (
    <div className="py-20">
      <Container>
        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          Selected UGC Major{" "}
          <span className="text-secondary">Western Clients</span>
        </Typography>

        <div className="mx-auto mt-12 scrollbar-hide flex max-w-[900px] snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
          {majorWesternClientsLogo.map((clientlogo, index) => (
            <div
              key={index}
              className="flex w-[100px] shrink-0 snap-start flex-col items-center"
            >
              <Image
                src={clientlogo}
                alt={`client-${index}`}
                height={300}
                width={300}
                className="h-full w-full"
              />
            </div>
          ))}
        </div>

        <ul className="mt-10 grid list-disc grid-cols-1 gap-x-6 gap-y-2 pl-6 md:grid-cols-2 lg:grid-cols-3">
          {majorWesternClients.map((name, index) => (
            <Typography variant="li" key={index}>
              {name}
            </Typography>
          ))}
        </ul>
      </Container>
    </div>
  )
}

export default SelectedUGCMajorWesternClients
