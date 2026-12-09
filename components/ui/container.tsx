import { cn } from "cn"
import { ReactNode } from "react"

type Props = {
  className?: string
  children: ReactNode
}

const Container = ({ className, children }: Props) => {
  return (
    <div className={cn("mx-auto w-[95%] max-w-[80rem]", className)}>
      {children}
    </div>
  )
}

export default Container
