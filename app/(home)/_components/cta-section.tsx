import { Button } from "@/components/ui/button"
import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { MessageSquareText, Sparkle } from "lucide-react"

const CTASection = () => {
  return (
    <div className="bg-[url('/hero-cta-bg.png')] bg-cover bg-center bg-no-repeat py-20">
      <Container className="flex items-center justify-between gap-5 max-md:flex-col">
        <section className="max-w-2xl flex-2">
          <Typography variant="h2" className="max-w-3xl max-md:text-center">
            Delivering integrated technology solutions that{" "}
            <span className="text-secondary">drive your success.</span>
          </Typography>
        </section>

        <section className="flex flex-1 items-center gap-4 md:justify-end">
          <Button variant={"secondary"}>
            <MessageSquareText />
            Let’s Chat
          </Button>
          <Button>
            <Sparkle fill="#fff" />
            Chat with AI
          </Button>
        </section>
      </Container>
    </div>
  )
}

export default CTASection
