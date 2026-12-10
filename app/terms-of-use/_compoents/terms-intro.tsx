import { Typography } from "@/components/ui/typography"
import React from "react"

const TermsIntro = () => {
  return (
    <div className="space-y-4">
      <Typography variant="p">
        {`   Welcome to www.ugctech.com (the "Site"). This Site is operated by UGC Technologies and Management Company Limited (“UGC” or “we”) and the content on the Site is owned by UGC or its affiliated companies. Please read these Terms of Use and the Privacy Statement contained on the Site, as they, together with any additional terms to which you agree when using particular elements of the Site, constitute the entire agreement regarding the Site and set forth the legally binding terms governing your visit to this Site. These Terms of Use apply to all persons who visit this Site ("Visitors"), regardless of your level of participation. `}
      </Typography>

      <Typography variant="p">
        {`By using this Site you agree that you have read, understand and accept the following Terms of Use ("Terms of Use") and the Privacy Statement, and you affirm that you are either more than 18 years of age, or an emancipated minor, or possess legal parental or guardian consent, and that you are fully able and competent to enter into the terms, conditions, obligations, affirmations, representations, and warranties set forth in these Terms of Use, and to abide by and comply with these Terms of Use. By using this Site, you also agree that you will not use this Site for any purpose that is unlawful or in contravention of these Terms of Use. UGC and its affiliates reserve the right to change these Terms of Use from time to time without notifying you. If you object to any such changes, your sole recourse shall be to cease using this Site. Continued use of the Site following the effective date any such changes shall indicate your acknowledgement of such changes and agreement to be bound by the Terms of Use of such changes. UGC may cease all or part of the Site at any time without notice and is not obligated to retain or return any post or comment. If you do not agree to any of these Terms of Use, or the Privacy Policy, please do not use the Site. 
        `}
      </Typography>
    </div>
  )
}

export default TermsIntro
