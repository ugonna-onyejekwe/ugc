import { Typography } from "@/components/ui/typography"
import React from "react"

const Section4 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Sharing
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`UGC may share the information it collects about you or your company in the following instances:`}
      </Typography>

      <ul className="mt-4 list-disc pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          as required by law, such as in conjunction with a subpoena, government
          inquiry, litigation, dispute resolution or similar legal process
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          when we believe in good faith that disclosure is necessary to protect
          our rights, protect your safety or the safety of others, investigate
          fraud or respond to a law enforcement request
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          with our services providers who work on our behalf and who do not have
          an independent right to use the information to which they have access
          or that we disclose to them
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          with our business partners for UGC marketing activities, business
          partner marketing activities or both
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          with third parties for research and development purposes (such as
          university research institutes)
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          in connection with the sale, transfer or financing of a significant
          part of a UGC business or its assets, including any such activities
          associated with a bankruptcy proceeding
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          within UGC, with our subsidiaries and affiliates.
        </Typography>
      </ul>

      <Typography variant="p" className="mt-4 text-justify">
        {`Apart from the purposes listed above, UGC will not share information about you or your company with other third parties for their independent use without your permission.`}
      </Typography>
    </div>
  )
}

export default Section4
