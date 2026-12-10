import Image from "next/image"
import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"

export default function OurStory() {
  return (
    <div className="bg-accent">
      <Container>
        <section className="pt-4 pb-20 sm:pt-10">
          <div className="flow-root">
            {/* Image */}
            <div className="relative mb-6 aspect-[5/3] w-full md:float-left md:mr-6 md:mb-4 md:w-[40%]">
              <Image
                src="/logo.png"
                alt="UGC Technologies Group of Companies"
                fill
                className="bg-primary object-contain p-6"
                sizes="(min-width: 768px) 40vw, 95vw"
              />
            </div>

            {/* All text flows around the image */}
            <Typography variant="p" className="!mt-0">
              Our Story
            </Typography>

            <Typography variant="h2" className="mt-1 mb-4">
              Who <span className="text-secondary">We Are</span>
            </Typography>

            <Typography variant="p" className="!mt-0 text-justify">
              <b>UGC Technologies Group of Companies</b> is a global provider of
              professional engineering, technology, and management services,
              with over 24 years of international experience supporting
              businesses across the United States, Asia, Africa, and other
              global markets.
            </Typography>

            <Typography variant="p" className="!mt-5 text-justify">
              Since 1994, we have built a reputation for delivering innovative,
              reliable, and cost-effective solutions across diverse industries,
              with particular depth in automotive engineering, supplier quality,
              manufacturing, production, sourcing, information technology,
              mobile communications, and power technology.
            </Typography>

            <Typography variant="p" className="!mt-5 text-justify">
              Our strength lies in our people. We bring together a highly
              experienced team of local and international professionals,
              including engineers, technical specialists, quality inspectors,
              and industry experts, who work collaboratively with our clients to
              understand their objectives and deliver measurable results. With
              an average professional experience of 25 years among our foreign
              experts and 12 years among our local professionals, we combine
              global expertise with local industry knowledge to meet complex
              business needs.
            </Typography>

            <Typography variant="p" className="!mt-5 text-justify">
              At UGC, we believe in working alongside our clients as strategic
              partners, representing their interests, maintaining their quality
              standards, and identifying opportunities for significant cost
              savings without compromising performance. Our professionals have
              supported projects across international markets, bringing valuable
              industry knowledge and experience from leading automotive
              manufacturers and Tier-1 suppliers.
            </Typography>

            <Typography variant="p" className="!mt-5 text-justify">
              Driven by a commitment to excellence, responsiveness, and
              continuous improvement, we provide high-value solutions that
              enhance business productivity and operational performance. With
              the capability to respond to client requests within 24 hours, we
              remain focused on delivering the expertise, efficiency, and
              innovation businesses need to thrive in an evolving global
              marketplace.
            </Typography>
          </div>
        </section>
      </Container>
    </div>
  )
}
