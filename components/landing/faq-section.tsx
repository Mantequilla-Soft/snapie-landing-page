import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'What is Snapie / Hive Snaps?',
    answer:
      'Snapie (also known as Hive Snaps) is a decentralized short-form content platform built on the Hive blockchain. It allows you to create and share quick posts, images, and thoughts while maintaining full ownership of your content and earning cryptocurrency rewards.',
  },
  {
    question: 'What is Hive and why does Snapie use it?',
    answer:
      'Hive is a fast, feeless, decentralized blockchain designed for social applications. We use Hive because it offers 3-second transaction times, zero transaction fees, true content ownership, and a built-in reward system. Your data cannot be deleted or censored by any central authority.',
  },
  {
    question: 'How do I earn rewards on Snapie?',
    answer:
      'When you post content on Snapie, other users can upvote your snaps. After a 7-day payout window, you receive HIVE and HBD (Hive Backed Dollars) cryptocurrency based on the value of the upvotes. You can also earn curation rewards by upvoting quality content from others.',
  },
  {
    question: 'Is Snapie free to use?',
    answer:
      'Yes! Snapie is completely free to use. There are no subscription fees, no hidden costs, and no transaction fees. You just need a Hive account to get started. If you do not have one, you can request a free account through our faucet.',
  },
  {
    question: 'How do I get a Hive account?',
    answer:
      'You can request a free Hive account through Snapie by clicking the "Request Hive Account" button. Fill out the form and we will help you create an account. Alternatively, you can create an account through other Hive services or purchase one directly.',
  },
  {
    question: 'Can I use Snapie on mobile devices?',
    answer:
      'Absolutely! Hive Snaps is available as a native app on both iOS (App Store) and Android (Google Play). You can also access the full web application at snapie.io from any mobile browser.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about Snapie and the Hive ecosystem.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
              <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
