import Image from "next/image"
import { partnersLogo } from "../_libs/constants"

const Partners = () => {
  return (
    <section className="overflow-hidden py-12">
      <div className="animate-partners-scroll flex w-max hover:[animation-play-state:paused]">
        {[...partnersLogo, ...partnersLogo].map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="mx-10 flex h-16 w-36 shrink-0 items-center justify-center"
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              width={144}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Partners
