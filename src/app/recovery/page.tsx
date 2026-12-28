import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { RecoveryCalculator } from "@/components/recovery-calculator";
import {
  INVOICE_RECOVERY_SHARE,
  QUOTE_CLOSE_SHARE,
} from "@/lib/recovery";

export const metadata: Metadata = {
  title: "Unpaid invoice and open quote recovery",
  description: `Enter unpaid invoices and open quotes. See an estimated monthly cash figure for a ${brand.name} office team. The number is a planning estimate, not a promise.`,
  alternates: { canonical: "/recovery" },
};

export default function RecoveryPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
        Free tool
      </p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl tracking-tight">
        Unpaid Invoice & Open Quote Recovery Calculator
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Start with the cash already sitting in unpaid invoices and open quotes.
        The estimate uses {Math.round(INVOICE_RECOVERY_SHARE * 100)}% of unpaid
        invoices and {Math.round(QUOTE_CLOSE_SHARE * 100)}% of open quotes as
        monthly cash that might be collected if follow-up actually happens. It
        is a planning number, not a promise.
      </p>
      <div className="mt-10">
        <RecoveryCalculator />
      </div>
    </div>
  );
}
