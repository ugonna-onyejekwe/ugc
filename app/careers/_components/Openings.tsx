import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import React from "react"
import { jobs } from "../_libs/constants"

const Openings = () => {
  return (
    <div className="bg-accent py-20">
      <Container>
        <div className="mb-10 text-center">
          <Typography
            variant="h2"
            className="mx-auto mt-4 max-w-3xl text-center"
          >
            Currently <span className="text-secondary">Open Positions</span>
          </Typography>
        </div>

        <div className="space-y-12">
          {jobs.map((job, index) => (
            <article key={index} className="space-y-6">
              {/* Role Banner Header */}
              <div className="bg-[#5b97be] px-6 py-5 text-white">
                <Typography
                  variant="h3"
                  className="text-xl font-semibold md:text-2xl"
                >
                  {job.title}
                </Typography>
                <Typography variant="p" className="mt-1 text-sm text-secondary">
                  Location:{" "}
                  <span className="font-semibold text-white/95">
                    {job.location}
                  </span>
                </Typography>
              </div>

              {/* Job Description */}
              <div className="space-y-3">
                <Typography
                  variant="h3"
                  className="text-base font-bold text-secondary md:text-lg"
                >
                  Job description
                </Typography>
                <div
                  className="space-y-2 text-sm leading-relaxed text-muted-foreground [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: job.description }}
                />
              </div>

              {/* Basic Qualification */}
              <div className="space-y-3">
                <Typography
                  variant="h3"
                  className="text-base font-bold text-secondary md:text-lg"
                >
                  Basic qualification:
                </Typography>
                <div
                  className="space-y-2 text-sm leading-relaxed text-muted-foreground [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                  dangerouslySetInnerHTML={{ __html: job.qualifications }}
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Openings
