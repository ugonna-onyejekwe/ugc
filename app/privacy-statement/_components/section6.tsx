import { Typography } from "@/components/ui/typography"
import React from "react"

const Section6 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Cookies/Tracking Technologies
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`UGC websites do not use cookies for tracking purposes`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`You can choose to have your computer warn you each time a cookie is being sent, or you can choose to turn off all cookies. You do this through your browser (like Internet Explorer) settings. Each browser is a little different, so look at your browser’s Help menu to learn the correct way to modify your cookies.`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`If you disable cookies off, some features will be disabled that make your site experience more efficient and some of our services will not function properly.`}
      </Typography>
    </div>
  )
}

export default Section6
