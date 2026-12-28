import { brand } from "@/config/brand";
import { ButtonLink } from "@/components/button-link";

export function CtaBand({
  title = "Start with the invoices and quotes already on the table.",
  body = "No sales call. Put in your numbers, see a suggested office team and price, and get a written scope by email. Nothing sends money, signs a contract, or messages a customer in a new way until you approve it.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-brass-soft uppercase">
            {brand.name}
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 text-base leading-7 text-paper/80">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/intake?plan=starter" variant="brass">
            Get the office team
          </ButtonLink>
          <ButtonLink
            href="/recovery"
            className="border border-white/20 bg-transparent text-paper hover:bg-white/10"
          >
            Estimate the cash
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
