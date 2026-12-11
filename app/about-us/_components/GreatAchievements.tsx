"use client"

import { Button } from "@/components/ui/button"
import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { ArrowRight, ArrowUp } from "lucide-react"
import Image from "next/image"
import React, { useEffect, useState } from "react"

const GreatAchievements = () => {
  const [readmore, setReadMore] = useState(true)

  useEffect(() => {
    const checkHash = () => {
      setReadMore(window.location.hash !== "")
    }

    const frame = requestAnimationFrame(checkHash)

    window.addEventListener("hashchange", checkHash)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("hashchange", checkHash)
    }
  }, [])

  return (
    <div className="py-20">
      <Container>
        <Typography variant="p" className="text-center">
          Our Success Cases
        </Typography>

        <Typography variant="h2" className="mx-auto mt-4 max-w-3xl text-center">
          Great <span className="text-secondary">Achievements</span>
        </Typography>

        <section className="mt-10">
          <div className="flow-root scroll-mt-24" id="general-motors">
            {/* case 1======================================== */}

            {/* Image */}
            <div className="relative mb-6 aspect-[5/3] w-full md:float-left md:mr-6 md:mb-4 md:w-[40%]">
              <Image
                src="/partner-1.png"
                alt="UGC Technologies Group of Companies"
                fill
                className="size-full"
                sizes="(min-width: 768px) 40vw, 95vw"
              />
            </div>

            <Typography variant="h3" className="!text-base">
              Our success case 1: General Motors
            </Typography>
            <Typography variant="p" className="text-secondary">
              From 1988 to 1990 @ Flint (Manufacturing), Michigan, USA
            </Typography>

            <Typography variant="p" className="!mt-4 text-justify">
              UGC competitively co-led in 100% transferring of the manufacturing
              of a General Motors automobile from a plant in Janesville,
              Wisconsin State, USA, to a plant in Flint, Michigan State, USA,
              for 100% manufacturing.  The automobile was hence manufactured in
              Flint, Michigan, in millions of units (M units)
              <br />
              <span>
                -  All the automobile acceptable technologies for its
                manufacturing were transferred from Janesville, Wisconsin, to
                Flint, Michigan, & localized in the city.
              </span>
              <br />
              <span>
                -  All other technologies for the manufacturing process
                assembling lines tooling, machineries and equipment were
                designed, developed, built, installed, launched,
                tried-out/debugged for the vehicle operations in Flint, Michigan
              </span>
              <br />
            </Typography>

            <Typography variant="p" className="!mt-4 text-justify">
              UGC was responsible for the 100% manufacturing of 656 units DAILY
              of full-sized Chevrolet Suburban SUV automobiles on a two 8-hours
              shifts.  Daily maintenance was done nightly on the 3rd shift. 
              These vehicles sold in the millions (1,000,000s) all across the
              USA, especially in Texas State, and globally.  Hundreds of
              thousands (100,000s) units of this automobile was sold and shipped
              out to many Middle-Eastern countries, including Saudi Arabia,
              Kuwait, etc. ​
            </Typography>

            <Typography variant="p" className="!mt-4 text-justify">
              UGC was ADDITIONALLY responsible for 100% manufacturing of
              hundreds of thousands (100,000s) units YEARLY of Chevrolet Blazer
              SUV automobiles. These vehicles were widely also sold across the
              USA and internationally.
            </Typography>

            <section className="mt-10">
              <Typography variant="h3" className="!text-base text-secondary">
                From 1990 to 1993 @ GM Technical Center (R & D), Warren,
                Michigan, USA
              </Typography>

              <ul className="list-disc space-y-2 pl-6">
                <Typography variant="li" className="!mt-4 text-justify">
                  Design and development of Chevrolet cars exhaust and catalytic
                  converters systems, windshield wiper systems and shock
                  absorbers
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  Design and development of Pontiac cars exhaust and catalytic
                  converters systems, windshield wiper systems and shock
                  absorbers
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  Management of the manufacturing of Chevrolet cars exhaust and
                  catalytic converters systems, windshield wiper systems and
                  shock absorbers in the USA, Canada and Mexico
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  Management of the manufacturing of Pontiac cars exhaust and
                  catalytic converters systems, windshield wiper systems and
                  shock absorbers in the USA, Canada and Mexico
                </Typography>
                <Typography variant="li" className="!mt-4 text-justify">
                  Development and management of over 20 suppliers of Chevrolet
                  cars exhaust and catalytic converters systems, windshield
                  wiper systems and shock absorbers in the USA, Canada and
                  Mexico
                </Typography>
                <Typography variant="li" className="!mt-4 text-justify">
                  Development and management of over 20 suppliers of Pontiac
                  cars exhaust and catalytic converters systems, windshield
                  wiper systems and shock absorbers in the USA, Canada and
                  Mexico
                </Typography>
              </ul>
            </section>

            <section className="mt-10">
              <Typography variant="h3" className="!text-base text-secondary">
                From 1993 to 2008 @ GM World Headquarters, GM Asia & Pacific
                Operations, GM of China, SGMW and Shanghai GM, China GM
                International Operations
              </Typography>

              <ul className="list-disc space-y-2 pl-6">
                <Typography variant="li" className="!mt-4 text-justify">
                  Trucks and Buses manufacturing in Brazil, Mexico, Russia, Old
                  Russian (CIS) States in Central Asia, Venezuela, etc.;
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  Automobile selections for International Manufacturing
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  Automobile global suppliers strategic search, assessments
                  (technical staff and technologies, financial, service,
                  quality, etc. capabilities), recruitment, development and
                  manufacturing operations management
                </Typography>

                <Typography variant="li" className="!mt-4 text-justify">
                  All global automobile suppliers’ made parts manufacturing for
                  GM manufacturing plants in Brazil, Mexico, Russia, Old Russian
                  (CIS) States in Central Asia, Venezuela, etc
                </Typography>
                <Typography variant="li" className="!mt-4 text-justify">
                  All global automobile suppliers’ made parts purchasing,
                  logistics and supply to GM manufacturing plants in Brazil,
                  Mexico, Russia, Old Russian (CIS) States in Central Asia,
                  Venezuela, etc
                </Typography>
                <Typography variant="li" className="!mt-4 text-justify">
                  <b>Complete 100% automobiles manufacturing</b> in Brazil,
                  Mexico, Russia, Old Russian (CIS) States in Central Asia,
                  Venezuela, etc.
                </Typography>
              </ul>
            </section>
            {/* case 1 ends======================================== */}

            <section hidden={!readmore}>
              {/* case 2======================================== */}
              <section
                className="mt-20 flow-root scroll-mt-24"
                id="shanghai-gm"
              >
                {/* Image */}
                <div className="relative mb-6 aspect-[5/3] w-full md:float-left md:mr-6 md:mb-4 md:w-[40%]">
                  <Image
                    src="/partner-2.png"
                    alt="UGC Technologies Group of Companies"
                    fill
                    className="size-full"
                    sizes="(min-width: 768px) 40vw, 95vw"
                  />
                </div>

                <Typography variant="h3" className="!text-base">
                  Our success case 2: Shanghai GM
                </Typography>
                <Typography variant="p" className="text-secondary">
                  From 1996 to 2005 @ GM of China and Shanghai GM, China
                </Typography>

                <section>
                  <Typography variant="p" className="!mt-4 text-justify">
                    UGC Automotives Technologies Company co-led in developing
                    strategies on transferring technologies to, and localising
                    of, the entire Buick Regal and Buick Century Cars (two
                    different models) in Shanghai, China, working with GM World
                    Headquarters, USA, and GM Asia & Pacific Operations, USA, at
                    the old GM World Headquarters, Downtown Detroit, Michigan,
                    USA, from 1996 to 1997
                  </Typography>

                  <Typography variant="p" className="!mt-4 text-justify">
                    UGC Automotives Technologies’ main responsibilities included
                    the design, development and management of technology-based
                    methods for GM to enter and establish its supplier base 100%
                    in China.  GM had NO prior supplier base in China before
                    1996, it was not available in China then.  UGC was also
                    based at the GM China Project Center in Brighton, Michigan
                    State, USA, 1996 to 1999.
                  </Typography>

                  <Typography variant="p" className="!mt-4">
                    Other UGC Automotives Technologies’ responsibilities were
                    implementation of:
                  </Typography>

                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <Typography variant="li" className="!mt-2 text-justify">
                      <b>Buick Regal</b> and <b>Buick Century</b> cars
                      manufacturing in Shanghai, China: Hundreds (100s) of
                      automobile global suppliers strategic search, assessments
                      (engineering/technical staff, technologies, financial,
                      service, quality, etc. capabilities), recruitment,
                      development, manufacturing and operations management for
                      GM and SAIC (SGM), China
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      All 1000s of global suppliers’ made{" "}
                      <b>
                        parts manufacturing, purchasing, logistics and supply
                      </b>{" "}
                      for GM and SAIC (SGM) automobile manufacturing plants in
                      China
                    </Typography>
                    <Typography variant="li" className="!mt-4 text-justify">
                      <b>Complete 100% Buick cars manufacturing</b> in Shanghai,
                      China
                    </Typography>
                  </ul>
                </section>

                <section className="mt-10">
                  <Typography
                    variant="h3"
                    className="!text-base text-secondary"
                  >
                    From 2004 to 2007 @ GM of China and Shanghai GM
                  </Typography>

                  <ul className="list-disc space-y-2 pl-6">
                    <Typography variant="li" className="!mt-4 text-justify">
                      UGC Automotives Technologies co-led in technologies
                      transfer to, and localising of, the entire Cadillac car in
                      Shanghai, China, working with GM World Headquarters, USA, 
                      Shanghai GM, and GM of China 
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      UGC Automotives Technologies’ main responsibilities
                      included the use of its designed and developed
                      technology-based methods to search for, selectively
                      recruit, develop and manage over 230 global (China,
                      Sino/US, Germany, France, Japan, South Korea, etc.)
                      suppliers for the GM and SAIC plant in Shanghai, PRC
                    </Typography>

                    <Typography variant="p" className="!mt-4">
                      Other UGC Automotives Technologies’ responsibilities were
                      implementation of:
                    </Typography>

                    <Typography variant="li" className="!mt-2 text-justify">
                      <b>Cadillac</b> cars manufacturing in Shanghai, China
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      Hundreds (100s) of automobile global suppliers strategic
                      search, assessments (engineering/technical staff,
                      technologies, financial, service, quality, etc.
                      capabilities), recruitment, development, manufacturing and
                      operations management for GM and SAIC, China
                    </Typography>
                    <Typography variant="li" className="!mt-4 text-justify">
                      All 1000s of global suppliers’ made{" "}
                      <b>
                        {" "}
                        parts manufacturing, purchasing, logistics and supply
                      </b>{" "}
                      for GM and SAIC automobile manufacturing plants in China
                    </Typography>
                    <Typography variant="li" className="!mt-4 text-justify">
                      <b>Complete 100% Cadillac cars manufacturing</b> in
                      Shanghai, China
                    </Typography>
                  </ul>
                </section>
              </section>
              {/* case 2 ends======================================== */}

              {/* case 3======================================== */}
              <section
                className="mt-20 flow-root scroll-mt-24"
                id="shanghai-gm-wuling"
              >
                {/* Image */}
                <div className="relative mb-6 aspect-[5/3] w-full md:float-left md:mr-6 md:mb-4 md:w-[40%]">
                  <Image
                    src="/partner-4.png"
                    alt="UGC Technologies Group of Companies"
                    fill
                    className="size-full"
                    sizes="(min-width: 768px) 40vw, 95vw"
                  />
                </div>

                <Typography variant="h3" className="!text-base">
                  Our success case 3: Shanghai GM Wuling
                </Typography>
                <Typography variant="p" className="text-secondary">
                  From 2002 to 2006 @ GM of China and SGMW, Liuzhuo, Guangxi,
                  China
                </Typography>

                <section>
                  <Typography variant="p" className="!mt-4 text-justify">
                    UGC Automotives Technologies co-led in transferring
                    technologies to, and localising of, the entire Spark car in
                    Liuzhou, China, working with GM World Headquarters, USA,
                    Wulin, SAIC and GM of China (the SGMW JV), Liuzhou
                  </Typography>

                  <Typography variant="p" className="!mt-4 text-justify">
                    UGC Automotives Technologies’ main responsibilities included
                    the use of its designed and developed technology-based
                    methods to search for, selectively recruit, develop and
                    manage{" "}
                    <b>
                      over 195 global (China, Sino/US, Germany, France, Japan,
                      South Korea, etc.) suppliers
                    </b>{" "}
                    for SAIC-GM-Wulin plant in Liuzhou, China
                  </Typography>

                  <Typography variant="p" className="!mt-4">
                    Other UGC Automotives Technologies’ responsibilities were
                    implementation of:
                  </Typography>

                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <Typography variant="li" className="!mt-2 text-justify">
                      <b>Spark</b> cars manufacturing in Liuzhou,
                      China: Hundreds (100s) of automobile global suppliers
                      strategic search, assessments (technical staff and
                      technologies, financial, service, quality, etc.
                      capabilities), recruitment, development and manufacturing
                      operations management for SAIC-GM-Wulin, Liuzhou
                      Autonomous Region, China
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      All (100%) global suppliers’ made{" "}
                      <b>parts manufacturing, purchasing, logistics & supply</b>{" "}
                      for GM, SAIC and Wulin automobile manufacturing plants in
                      China
                    </Typography>
                    <Typography variant="li" className="!mt-4 text-justify">
                      <b>Complete 100% Spark cars manufacturing</b> in Liuzhou,
                      China
                    </Typography>
                  </ul>
                </section>

                <section className="mt-10">
                  <Typography
                    variant="h3"
                    className="!text-base text-secondary"
                  >
                    From 2002 to 2006 @ GM of China and SGMW, Liuzhuo, Guangxi,
                    China
                  </Typography>

                  <ul className="list-disc space-y-2 pl-6">
                    <Typography variant="li" className="!mt-4 text-justify">
                      UGC co-led the engineering DESIGN up-grade of the Shanghai
                      GM Wuling (SGMW) Minivan in Liuzhou, Guangxi Autonomous
                      Region, China, in the 2000s. The SGMW JV includes three
                      parties: GM of the USA, SAIC and Wulin (both of China). 
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      UGC Automotives Technologies’ main responsibilities
                      included the use of its designed and developed
                      technology-based methods to search for, selectively
                      recruit, develop and manage{" "}
                      <b>
                        over 200 global (China, Sino/US, Germany, France, Japan,
                        South Korea, etc.) suppliers
                      </b>{" "}
                      for the SAIC-GM-Wulin plant, Liuzhou, PRC
                    </Typography>

                    <Typography variant="p" className="!mt-4">
                      Other UGC Automotives Technologies’ responsibilities were
                    </Typography>

                    <Typography variant="li" className="!mt-2 text-justify">
                      <b>Minivan</b> manufacturing in Liuzhou, China: Hundreds
                      (100s) of automobile global suppliers strategic search,
                      assessments (engineering/technical staff, technologies,
                      financial, service, quality, etc. capabilities),
                      recruitment, development and manufacturing operations
                      management for SAIC-GM-Wulin , Liuzhou, Guangxi, China
                    </Typography>

                    <Typography variant="li" className="!mt-4 text-justify">
                      All global suppliers’ made{" "}
                      <b>
                        parts manufacturing, purchasing, logistics and supply
                      </b>{" "}
                      for GM, SAIC and Wulin automobile manufacturing plants
                    </Typography>
                    <Typography variant="li" className="!mt-4 text-justify">
                      <b>Complete 100% minivan manufacturing</b> in Liuzhou,
                      China
                    </Typography>
                  </ul>
                </section>
              </section>
              {/* case 3 ends======================================== */}

              {/* case 4======================================== */}
              <section className="mt-20 flow-root scroll-mt-24" id="ugc-auto">
                {/* Image */}
                <div className="relative mb-6 aspect-[5/3] w-full md:float-left md:mr-6 md:mb-4 md:w-[40%]">
                  <Image
                    src="/ugc-auto.png"
                    alt="UGC Technologies Group of Companies"
                    fill
                    className="size-full"
                    sizes="(min-width: 768px) 40vw, 95vw"
                  />
                </div>

                <Typography variant="h3" className="!text-base">
                  Our success case 4: UGC Auto
                </Typography>
                <Typography variant="p" className="text-secondary">
                  Currently Working On A Transplant Project:
                </Typography>

                <section>
                  <Typography
                    variant="h3"
                    className="!mt-4 text-justify !text-base"
                  >
                    ELECTRIC VEHICLES: SUVs, Buses, etc. MANUFACTURING
                  </Typography>

                  <Typography variant="p" className="!mt-4 text-justify">
                    UGC Automotive Technologies has room for reputable,
                    world-renowned investors, participation in the project.
                    Preferred investors include major automobile OEMs and
                    banking and capital investment companies.
                  </Typography>

                  <Typography variant="p" className="!mt-4">
                    All qualified and serious potential investors are welcome
                    for detailed in-person discussions anywhere, globally.​ All
                    detailed information is available and would be given to the
                    right potential investor by UGC Automotive Technologies
                    Company.
                  </Typography>
                </section>
              </section>
              {/* case 4 ends======================================== */}
            </section>

            <Button
              variant={"ghost"}
              className="mt-5 flex justify-self-center rounded-none border-b-gray-200 text-secondary"
              onClick={() => setReadMore(!readmore)}
            >
              {readmore ? (
                <>
                  Done Reading <ArrowUp />
                </>
              ) : (
                <>
                  Continue Reading <ArrowRight />
                </>
              )}
            </Button>
          </div>
        </section>
      </Container>
    </div>
  )
}

export default GreatAchievements
