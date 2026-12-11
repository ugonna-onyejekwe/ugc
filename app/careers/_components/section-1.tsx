import { Typography } from "@/components/ui/typography"
import React from "react"

const Section1 = () => {
  return (
    <div>
      <div className="bg-[#5b97be] px-6 py-5 text-white">
        <Typography variant="h3" className="text-xl font-semibold md:text-2xl">
          Automotive Senior Mechanical Design Engineers
        </Typography>
        <Typography variant="p" className="mt-1 text-sm text-secondary">
          Location: <span className="font-semibold text-white/95">Asia</span>
        </Typography>
      </div>

      <div className="mt-6">
        <Typography variant="h3" className="mb-4 text-secondary">
          Job description
        </Typography>
        <Typography variant="p" className="mb-4 text-justify">
          {`Your responsibilities will be:`}
        </Typography>

        <ol className="mt-4 list-decimal pl-6">
          <Typography variant="li" className="mb-2 text-justify">
            Product design
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Core design team interface
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Localized component and assembly validation
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Supporting supplier and plant manufacturing process development
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Working with designers and validation engineers to coordinate
            component and assembly drawings, bills of material and
            specifications
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Creating validation plans
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Data analysis and report generation
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Technical expertise support to applications teams
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Work with UGC Technologies Team and the client’s manufacturing teams
            for global components sourcing
          </Typography>
        </ol>
      </div>

      <div className="mt-6">
        <Typography variant="h3" className="mb-4 text-secondary">
          Basic qualification:
        </Typography>

        <ul className="mt-4 list-disc pl-6">
          <Typography variant="li" className="mb-2 text-justify">
            {`        Bachelor's degree in Mechanical Engineering from a recognized university`}
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Domestic and international travel required (approximately 70%)
          </Typography>
        </ul>

        <Typography
          variant="p"
          className="mt-4 mb-2 font-semibold text-foreground"
        >
          {`Preferred:`}
        </Typography>

        <ul className="list-disc pl-6">
          <Typography variant="li" className="mb-2 text-justify">
            {`     Master's Degree in Mechanical Engineering holders will be given priority.`}
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Knowledge of powertrain system component manufacturing processes
            (aluminum castings, steel stampings, etc.) is a plus
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Ability to speak Chinese, Korean, Japanese, German and/or English
          </Typography>
        </ul>

        <Typography variant="p" className="mt-6 text-justify">
          {`All qualified applicants are considered for employment at UGC Technologies without regard to race, color, religion, sex, sexual orientation, national origin, age, disability, protected veteran status or genetic information`}
        </Typography>
      </div>
    </div>
  )
}

export default Section1
