import { Typography } from "@/components/ui/typography"
import React from "react"

const Section3 = () => {
  return (
    <div>
      <div className="bg-[#5b97be] px-6 py-5 text-white">
        <Typography className="text-xl font-semibold md:text-2xl" variant="h3">
          Automotive Advanced Manufacturing Engineers
        </Typography>
        <Typography className="mt-1 text-sm text-secondary" variant="p">
          Location: <span className="font-semibold text-white/95">Asia</span>
        </Typography>
      </div>

      <div className="mt-6">
        <Typography className="mb-4 text-secondary" variant="h3">
          Job description
        </Typography>
        <Typography className="mb-2 text-justify" variant="p">
          {`Lead and take ownership of Design-to-Cost process for Driveline & Chassis products with a strong focus on pre-determined cost targets. Provide consideration of new innovative manufacturing technologies, as well as, best use of installed equipment at MPT plants. Support Sales and Finance during price building and negotiation process.`}
        </Typography>
        <Typography
          className="mt-4 mb-2 font-semibold text-foreground"
          variant="p"
        >
          {`Major Responsibilities:`}
        </Typography>

        <ol className="mt-2 list-decimal pl-6">
          <Typography className="mb-2 text-justify" variant="li">
            Lead Design- to-Cost and Assembly in close coordination with
            Engineering and Purchasing
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Collaborate on plant layout concepts, supply base concepts, logistic
            concepts, process flow and master timing charts.
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Evaluate product specifications with quoting team
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Define vertical integration in coordination with global
            manufacturing strategy / footprints
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Consider latest manufacturing technologies
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Consider lean manufacturing &amp; flexible manufacturing concepts
            during layouts, keeping the operator in mind when quoting equipment.
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Define process flows and cycle times for in-house parts and assembly
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Consolidation of product calculation (material cost, process cost)
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Define capital investment demand under consideration of available
            equipment (close coordination with capital manager and MPT plants)
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Define pre-operating cost (tooling, planning, launch cost)
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Develop master timing chart for manufacturing milestones
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Additional duties and responsibilities as assigned.
          </Typography>
        </ol>
      </div>

      <div className="mt-6">
        <Typography className="mb-4 text-secondary" variant="h3">
          Basic qualification:
        </Typography>

        <ol className="mt-4 list-decimal pl-6">
          <Typography className="mb-2 text-justify" variant="li">
            Mechanical or Industrial Engineering degree or equivalent
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Economic and global thinking and commercial basic knowledge
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Minimum 12 years of work experience in processing parts
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Mechanical or Industrial Engineering degree or equivalent
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Strong knowledge of state-of-the-art manufacturing technologies for
            powertrain and plastics products
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Experience in lean manufacturing practices
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Strong analytical, organizational and communication skills
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Strong economic and global thinking and commercial basic knowledge
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Knowledge of Magna Powertrain products, facilities, and plants
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Willingness to travel up to 60% or more.
          </Typography>
        </ol>
      </div>

      <div className="mt-6">
        <Typography className="mb-4 text-secondary" variant="h3">
          Key Success Factors and Activities:
        </Typography>

        <ol className="mt-4 list-decimal pl-6">
          <Typography className="mb-2 text-justify" variant="li">
            Creativity &amp; Innovation: Able to generate creative ideas to
            solve problems and improve work methods; apply novel approaches to
            situations; independently apply professional expertise in ways that
            are unique or innovative; collaborate with team members to
            brainstorm creative approaches; rethink situations to create new
            opportunities or overcome obstacles.
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Flexibility &amp; Achieving Change: Able to positively deal with
            changes that affect job requirements; adapt to shifting priorities
            in response to the needs of internal and external customers; quickly
            recognize situations/conditions where change is needed; work to
            clarify situations where information, instructions, or objectives
            are ambiguous; support organizational change.
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Problem Solving &amp; Analysis: Able to gather appropriate data and
            diagnose the cause of a problem before taking action; separate
            causes from symptoms; apply lessons learned from others who
            encountered similar problems or challenges; anticipate problems and
            develop contingency plans to deal with them; develop and evaluate
            alternative courses of action.
          </Typography>
          <Typography className="mb-2 text-justify" variant="li">
            Technical/Functional Expertise: Able to demonstrate mastery of the
            technical/functional skills necessary for performing own job;
            maintain state-of-the-art knowledge of the advances in field;
            regularly publish or present on leading-edge issues; conduct
            leading-edge research or similar work that has organization-wide
            impact; play a key role in advancements in profession.
          </Typography>
        </ol>

        <Typography className="mt-6 text-justify" variant="p">
          {`All qualified applicants are considered for employment at UGC Technologies without regard to race, color, religion, sex, sexual orientation, national origin, age, disability, protected veteran status or genetic information`}
        </Typography>
      </div>
    </div>
  )
}

export default Section3
