import { cn } from "cn"
import Image from "next/image"
import Link from "next/link"

type Props = {
  ImageClassName?: string
  imgSrc?: string
  className?: string
}

const Logo = ({ className, imgSrc, ImageClassName }: Props) => {
  return (
    <Link href={"/"} className={cn(className)}>
      <Image
        src={imgSrc ?? "/logo.png"}
        alt="ugc logo"
        height={120}
        width={258}
        className={cn("h-full w-fit", ImageClassName)}
      />
    </Link>
  )
}

export default Logo
