import { sampleRoiReport } from "@/content/roi-report";
import { formatDollars } from "@/lib/recovery";

export function RoiReportPreview() {
  return (
    <article className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-brass uppercase">
            {sampleRoiReport.label}
          </p>
          <h3 className="mt-2 font-serif text-3xl tracking-tight">
            1-page monthly ROI report
          </h3>
          <p className="mt-2 text-sm text-muted">
            {sampleRoiReport.business} · {sampleRoiReport.period}
          </p>
        </div>
        <p className="rounded-full border border-brass/40 bg-[#f8efd8] px-3 py-1 text-xs font-semibold tracking-wide text-brass uppercase">
          Sample, not a client result
        </p>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-moss/70 p-4">
          <dt className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Tasks completed
          </dt>
          <dd className="mt-2 font-serif text-4xl tracking-tight">
            {sampleRoiReport.tasksCompleted}
          </dd>
        </div>
        <div className="rounded-2xl bg-moss/70 p-4">
          <dt className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Hours saved
          </dt>
          <dd className="mt-2 font-serif text-4xl tracking-tight">
            {sampleRoiReport.hoursSaved}
          </dd>
        </div>
        <div className="rounded-2xl bg-moss/70 p-4">
          <dt className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Money collected
          </dt>
          <dd className="mt-2 font-serif text-4xl tracking-tight">
            {formatDollars(sampleRoiReport.moneyCollected)}
          </dd>
        </div>
      </dl>

      <ul className="mt-6 divide-y divide-line">
        {sampleRoiReport.lines.map((line) => (
          <li key={line.label} className="flex justify-between gap-4 py-3 text-sm">
            <span className="text-muted">{line.label}</span>
            <span className="font-medium">{line.value}</span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm leading-6 text-muted">{sampleRoiReport.note}</p>
    </article>
  );
}
