import { Typography } from "@/components/ui/typography"
import React from "react"

const Section1 = () => {
  return (
    <div className="mt-4">
      <Typography variant="h3" className="mb-4 text-secondary">
        Scope
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`This Privacy Statement applies to personal information we obtain from and about individuals interacting with UGC and its websites, products and services. It does not apply to personal information we obtain in our capacity as an employer.`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`This Privacy Statement covers all UGC businesses and subsidiaries globally.`}
      </Typography>
    </div>
  )
}

export default Section1
