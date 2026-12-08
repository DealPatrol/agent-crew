import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8">
      <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
        404
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">That page is not on the crew list.</h1>
      <p className="mt-4 text-base leading-7 text-muted">
        The link may be old. The roles, the industries, and the intake form are
        all still on {brand.name}.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back home</ButtonLink>
        <ButtonLink href="/intake" variant="ghost">
          Start the intake
        </ButtonLink>
      </div>
    </div>
  );
}
