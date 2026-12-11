import { SOCIALS_LINKS } from "@/lib/constants"
import { FaXTwitter } from "react-icons/fa6"
import { FaFacebookF } from "react-icons/fa"
import { FaYoutube } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa"
import { appRoutes } from "@/lib/routes"

export const socialIcons = [
  {
    icon: FaFacebookF,
    link: SOCIALS_LINKS.facebok,
  },
  {
    icon: FaXTwitter,
    link: SOCIALS_LINKS.x,
  },
  {
    icon: FaYoutube,
    link: SOCIALS_LINKS.youtube,
  },
  {
    icon: FaLinkedin,
    link: SOCIALS_LINKS.facebok,
  },
]

export const quickLinks = [
  {
    label: "About Us",
    href: appRoutes.AboutUs,
  },
  {
    label: "Clients & Partners",
    href: appRoutes.clients,
  },
  {
    label: "Careers",
    href: appRoutes.careers,
  },
  {
    label: "Our Success Cases",
    href: appRoutes.AboutUs + "#general-motors",
  },
  {
    label: "Terms of Use",
    href: appRoutes.termsOfUse,
  },
  {
    label: "Privacy Statement",
    href: appRoutes.privacyStatement,
  },
]

export const productAndServiceLinks = [
  {
    label: "Automotive Technology Company",
    href: appRoutes.products,
  },
  {
    label: "Tech Management Company",
    href: appRoutes.products,
  },
  {
    label: "Power Technology Company",
    href: appRoutes.products,
  },
  {
    label: "Mobile Communication Technology",
    href: appRoutes.products,
  },
  {
    label: "Information Technology",
    href: appRoutes.products,
  },
]

export const supportLinks = [
  {
    label: "Request for Proposal",
    href: appRoutes.contactUs,
  },
  {
    label: "FAQ",
    href: appRoutes.faqs,
  },
  {
    label: "Contact Us",
    href: appRoutes.contactUs,
  },
  {
    label: "Let’s Chat",
    href: appRoutes.contactUs,
  },
  {
    label: "Chat with AI",
    href: appRoutes.contactUs,
  },
  // {
  //   label: "Videos",
  //   href: appRoutes.AboutUs,
  // },
]
