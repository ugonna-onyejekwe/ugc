import { Typography } from "@/components/ui/typography"
import React from "react"

const Section2 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Linking, crawling and archiving
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`If you would like to link to this Site, you must comply with the following guidelines:`}
      </Typography>

      <ol className="mt-4 list-decimal pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          Do not incorporate any content from this Site into your site (e.g., by
          in-lining, framing or creating other browser or border environments
          around the website content). You may only link to, not replicate, the
          Site content;
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          You may not use any UGC trademarks, logos, designs or service marks in
          your links;
        </Typography>

        <Typography variant="li" className="mb-4 text-justify">
          You may not create the appearance of a relationship or affiliation
          with UGC; and
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          Your site may not contain offensive, distasteful, illegal or
          inappropriate content.
        </Typography>
      </ol>

      <Typography variant="p" className="mt-4 text-justify">
        {`If you would like to use a web crawler or other search tool to gather information from the Site, you must comply with the provisions of the robots.txt file of the site and you may not circumvent CAPTCHA or other security measures.`}
      </Typography>
    </div>
  )
}

export default Section2
