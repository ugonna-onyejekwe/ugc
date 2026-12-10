import { Typography } from "@/components/ui/typography"
import React from "react"

const Section3 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Other Conditions/Restrictions
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`CAUTION: ANY ATTEMPT BY ANY INDIVIDUAL TO DELIBERATELY DAMAGE ANY WEBSITE, TAMPER WITH THE SUBMISSION PROCESS, OR OTHERWISE UNDERMINE UGC’S LEGITIMATE BUSINESS OPERATIONS MAY BE A VIOLATION OF CRIMINAL AND CIVIL LAWS AND SHOULD SUCH AN ATTEMPT BE MADE, UGC RESERVES THE RIGHT TO COOPERATE IN THE PROSECUTION OF ANY SUCH INDIVIDUAL(S) AND TO PURSUE ALL REMEDIES TO THE FULLEST EXTENT PERMITTED BY LAW.`}
      </Typography>

      <Typography variant="p" className="text-justify">
        {`This Site is intended as a resource and discussion forum for people interested in UGC products, services, projects and initiatives. Unfortunately, this isn’t the place to address customer service questions or concerns. If you have a question about UGC products and services, please contact us directly.`}
      </Typography>
    </div>
  )
}

export default Section3
