import { Typography } from "@/components/ui/typography"
import React from "react"

const Section3 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Use
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`The information UGC collects about you and your vehicle will be used:`}
      </Typography>

      <ul className="mt-4 list-disc pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          to provide products and services
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          to maintain customer relationships
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          to operate UGC websites
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          to provide information and product updates
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          for marketing purposes
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          to customize and improve communication content
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          to comply with legal requirements.
        </Typography>
      </ul>
    </div>
  )
}

export default Section3
