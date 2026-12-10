import { Typography } from "@/components/ui/typography"
import React from "react"

const Section4 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Trademark Notice
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`The UGC name, and all trademarks and logos displayed on this Site are owned or used under license by UGC. The unauthorized use of any trademark displayed on this Site is strictly prohibited.`}
      </Typography>
    </div>
  )
}

export default Section4
