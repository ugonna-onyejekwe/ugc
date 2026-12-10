import { Typography } from "@/components/ui/typography"
import React from "react"

const Section8 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        California Online Privacy Protection Act
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`CalOPPA is the first state law in the nation to require commercial websites and online services to post a privacy policy. The law's reach stretches well beyond California to require a person or company in the United States (and conceivably the world) that operates websites collecting personally identifiable information from California consumers to post a conspicuous privacy policy on its website stating exactly the information being collected and those individuals with whom it is being shared, and to comply with this policy.`}
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`According to CalOPPA we agree to the following:`}
      </Typography>

      <ul className="mt-4 list-disc pl-6">
        <Typography variant="li" className="mb-4 text-justify">
          Users can visit our site anonymously
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          Once this privacy policy is created, we will add a link to it on our
          home page, or as a minimum on the first significant page after
          entering our website
        </Typography>
        <Typography variant="li" className="mb-4 text-justify">
          {`Our Privacy Policy link includes the word 'Privacy', and can be easily
          be found on the page specified above.`}
        </Typography>
      </ul>

      <Typography variant="p" className="mt-4 text-justify">
        {`Users will be notified of any privacy policy changes on our Privacy Policy Page. Users are able to change their personal information by emailing us.`}
      </Typography>
    </div>
  )
}

export default Section8
