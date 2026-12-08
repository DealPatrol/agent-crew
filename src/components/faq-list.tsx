import { faqs } from "@/content/faq";

export function FaqList() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq, index) => (
        <details key={faq.question} className="group py-1" open={index === 0} name="faq">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-4 text-left text-lg font-medium">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="mt-1 text-brass transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-base leading-7 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
