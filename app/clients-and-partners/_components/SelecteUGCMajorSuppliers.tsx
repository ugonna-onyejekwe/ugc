import Container from "@/components/ui/container"
import Image from "next/image"
import React from "react"
import { majorSuppliersLogo } from "../_libs/constants"
import { Typography } from "@/components/ui/typography"

const SelecteUGCMajorSuppliers = () => {
  return (
    <div className="bg-accent py-20">
      <Container>
        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          Selected{" "}
          <span className="text-secondary">Suppliers Developed by UGC</span>
        </Typography>

        <div className="mx-auto mt-12 scrollbar-hide flex max-w-[600px] snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
          {majorSuppliersLogo.map((clientlogo, index) => (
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
      </Container>
    </div>
  )
}

export default SelecteUGCMajorSuppliers
