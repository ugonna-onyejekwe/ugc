import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import {
  productAndServiceLinks,
  quickLinks,
  socialIcons,
  supportLinks,
} from "./_libs/footer-data"
import Link from "next/link"
import Image from "next/image"

const Footer = () => {
  return (
    <div className="border-t bg-primary text-gray-300">
      <Container>
        <div className="flex flex-wrap justify-between gap-10 pt-15 max-sm:flex-col md:pt-20">
          {/* logo */}
          <section>
            <Link href={"/"}>
              <Image
                src={"/logo-fit.png"}
                alt="ugc logo"
                height={120}
                width={140}
              />
            </Link>

            <section className="mt-5 space-y-2">
              <Typography variant="p" className="text-gray-300">
                100 West Big Beaver Road, Troy, Michigan, USA
              </Typography>

              <Typography variant="p" className="text-gray-300">
                (+1) 947 265 3052 
              </Typography>

              <Typography variant="p" className="text-gray-300 hover:underline">
                <a href="mailto:info@ugctechs.com">info@ugctechs.com</a>
              </Typography>
            </section>
          </section>

          {/* Product and services */}
          <section>
            <Typography variant="h3">Products & Services</Typography>

            <div className="mt-4 flex flex-col gap-3">
              {productAndServiceLinks.map((link) => (
                <Typography
                  variant="p"
                  key={link.label}
                  className="text-gray-300 transition-all hover:text-white hover:underline"
                >
                  <Link href={link.href}>{link.label}</Link>
                </Typography>
              ))}
            </div>
          </section>

          {/* Quick links */}
          <section>
            <Typography variant="h3">Quick Links</Typography>

            <div className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Typography
                  variant="p"
                  key={link.label}
                  className="text-gray-300 transition-all hover:text-white hover:underline"
                >
                  <Link href={link.href}>{link.label}</Link>
                </Typography>
              ))}
            </div>
          </section>

          {/* Support */}
          <section>
            <Typography variant="h3">Support</Typography>

            <div className="mt-4 flex flex-col gap-3">
              {supportLinks.map((link) => (
                <Typography
                  variant="p"
                  key={link.label}
                  className="text-gray-300 transition-all hover:text-white hover:underline"
                >
                  <Link href={link.href}>{link.label}</Link>
                </Typography>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 pb-20">
          <Typography
            variant="p"
            className="flex gap-3 text-wrap text-gray-300"
          >
            <span>&copy;</span>
            1994 - 2026 UGC Technologies Group. All rights reserved
          </Typography>

          <section className="flex items-center gap-4">
            {socialIcons.map((icon, index) => (
              <Link
                key={index}
                href={icon.link}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white transition-colors hover:border-secondary hover:text-secondary"
              >
                <icon.icon className="size-4" />
              </Link>
            ))}
          </section>
        </div>
      </Container>
    </div>
  )
}

export default Footer
