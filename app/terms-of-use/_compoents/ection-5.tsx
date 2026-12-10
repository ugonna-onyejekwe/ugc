import { Typography } from "@/components/ui/typography"
import React from "react"

const Section5 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Changes to the Site
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`UGC and its affiliates reserve the right to change, modify, suspend, discontinue or permanently cancel this Site's operation or portions thereof without any notice to you, including but not limited to product specifications or prices, at any time and from time to time without notice and without incurring any obligations. Your use of this Site after any changes are posted will be considered acceptance of such changes.`}
      </Typography>
    </div>
  )
}

export default Section5
