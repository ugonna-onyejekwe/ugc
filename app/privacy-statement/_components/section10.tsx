import { Typography } from "@/components/ui/typography"
import React from "react"

const Section10 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Changes to Privacy Statement
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`We may update this Privacy Statement from time to time. We will do so by posting additions or modifications to this page.`}
      </Typography>
      <Typography variant="p" className="mb-2 text-justify">
        {`Effective date: September 1, 2011`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`Last modified: March 24, 2015`}
      </Typography>
    </div>
  )
}

export default Section10
