import { Typography } from "@/components/ui/typography"
import React from "react"

const Section7 = () => {
  return (
    <div>
      <Typography variant="h3" className="mb-4 text-secondary">
        Indemnity and Hold Harmless
      </Typography>
      <Typography variant="p" className="mb-4 text-justify">
        {`By using this Site you agree that you will defend, indemnify and hold harmless UGC and its subsidiaries and affiliates, their respective distributors, dealers, dealer associations and advertising and promotions agencies, together with their respective employees, agents, directors, officers and shareholders, from and against all the liabilities, claims, damages and expenses (including reasonable attorneys' fees and costs) arising out of your use of this Site, your breach or alleged breach of these Terms of Use, and/or your breach or alleged violation of the patent, copyright, trademark, proprietary or other rights of third parties. UGC reserves the right to assume the exclusive defense and control of any matter otherwise subject to indemnification by you, and, in such case, you shall agree to cooperate with UGC's defense of such claim.`}
      </Typography>
    </div>
  )
}

export default Section7
