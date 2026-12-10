import { Typography } from "@/components/ui/typography"
import React from "react"

const Section2 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Information Collected
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`As you interact with UGC, there may be opportunities for you to provide us with your information. Additionally, we may collect certain information about you or your company as further described below.`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`You may provide us with information about you or your company through a number of sources: UGC websites, products, services, surveys and related events, The types of information that UGC collects about you may include, but are not limited to:`}
      </Typography>

      <ul className="mt-4 list-disc pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          contact information (such as name, address, city, state and ZIP code,
          email address and telephone number)
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          {`        non-credit-related marketing profile information (such as the products
          and services in which you're interested).`}
        </Typography>
      </ul>
    </div>
  )
}

export default Section2
