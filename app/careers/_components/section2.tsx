import { Typography } from "@/components/ui/typography"
import React from "react"

const Section2 = () => {
  return (
    <div>
      <div className="bg-[#5b97be] px-6 py-5 text-white">
        <Typography variant="h3" className="text-xl font-semibold md:text-2xl">
          Automotive Senior Project Engineers
        </Typography>
        <Typography variant="p" className="mt-1 text-sm text-secondary">
          Location: <span className="font-semibold text-white/95">Asia</span>
        </Typography>
      </div>

      <div className="mt-6">
        <Typography variant="h3" className="mb-4 text-secondary">
          Job description
        </Typography>
        <Typography variant="p" className="mb-1 text-justify">
          {`Your responsibilities will be:`}
        </Typography>
        <Typography variant="p" className="mb-4 text-justify">
          {`Project lead for multi-faceted Engineering programs and associated technical strategy for ongoing automotive projects. The position requires good organizational skills and strong communication with internal and external customers in order to integrate technical requirements into the product scope:`}
        </Typography>

        <ol className="mt-4 list-decimal pl-6">
          <Typography variant="li" className="mb-2 text-justify">
            Maintain and report progress of vehicle future projects to
            management team.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Develop and coordinate new project/program proposals
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Communicate technical requirements to support the business case
            evaluation.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Transition approved future projects to engineering organization once
            funding is approved.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Develop program schedule based requirements from functional area.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Align program/project plans across organizations.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Alert organization(s) to resource synergy opportunities and timing
            alignments.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Monitor and track activities according to the engineering program
            milestones.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Primary interface / link between Financial and Engineering to
            integrate funding requirements into operative planning
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Collaborate with financial controlling to fund current and future
            projects.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Lead cross functional activities with regional global counterparts
            in Engineering, Manufacturing, Sales, Purchasing, and supplier base.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Establish lean/efficient program management processes which can be
            implemented within the Global organization.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Generate and implement ideas to continuously improve work
            environment, systems, tools, processes as well as product cost and
            quality and team work.. And above all, maintain professional and
            social interaction in a multi-cultural environment.
          </Typography>
        </ol>
      </div>

      <div className="mt-6">
        <Typography variant="h3" className="mb-4 text-secondary">
          Basic qualification:
        </Typography>

        <ol className="mt-4 list-decimal pl-6">
          <Typography variant="li" className="mb-2 text-justify">
            Bachelors of Science in Mechanical Engineering Technology,
            Electrical Engineering Technology, Mechanical or Electrical
            Engineering with 15 year of experience.;
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Detailed understanding of engineering development processes and
            downstream impacts.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Ability to manage multiple projects and tasks and communicate across
            span from working level engineer to senior executives.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Experience leading projects involving cross functional groups.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Demonstrated excellent teamwork and networking skills.
          </Typography>
          <Typography variant="li" className="mb-2 text-justify">
            Proficiency in MS Office and experience preparing and providing
            presentations, along with strong verbal &amp; written skills is
            strongly preferred.
          </Typography>
        </ol>

        <Typography variant="p" className="mt-6 text-justify">
          {`All qualified applicants are considered for employment at UGC Technologies without regard to race, color, religion, sex, sexual orientation, national origin, age, disability, protected veteran status or genetic information`}
        </Typography>
      </div>
    </div>
  )
}

export default Section2
