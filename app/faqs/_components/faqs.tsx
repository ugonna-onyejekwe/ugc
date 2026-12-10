import Container from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { faqs } from "../_libs/constants"

const Faqs = () => {
  return (
    <div className="py-20">
      <Container>
        <div className="space-y-12">
          {faqs.map((faq, index) => (
            <article key={index} className="space-y-6">
              {/* Question Banner Header */}
              <div className="bg-[#5b97be] px-8 py-6 text-white">
                <Typography
                  variant="p"
                  className="mb-1 text-sm font-semibold text-secondary"
                >
                  Question {index + 1}
                </Typography>
                <Typography
                  variant="h3"
                  className="text-xl font-semibold md:text-2xl"
                >
                  {faq.question}
                </Typography>
              </div>

              {/* Answer Content */}
              <div
                className="space-y-4 text-sm leading-relaxed text-muted-foreground [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: faq.answer }}
              />
            </article>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Faqs
