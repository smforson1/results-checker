import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What if I lose my PIN?",
    answer: "If you lose your PIN, you will need to purchase a new one. We do not store PINs for security reasons.",
  },
  {
    question: "Can I use one PIN for multiple students?",
    answer: "No, each PIN is unique to one student and can only be used a limited number of times for that student's result.",
  },
  {
    question: "I'm having trouble viewing my result.",
    answer: "Please ensure you have entered the correct Student ID and PIN. If the problem persists, contact our support team at support@resultswift.edu.",
  },
  {
    question: "Is the payment process secure?",
    answer: "Yes, all payments are processed through a secure payment gateway to protect your information.",
  },
];

export default function Faq() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
