import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Important Dates" };

const tba = "To be announced";
const groups = [
  { round: null, rows: [["Paper Submission Starts", tba]] },
  { round: "First Round", rows: [["Paper Submission Deadline", tba], ["Notification of Paper Acceptance", tba]] },
  { round: "Second Round", rows: [["Paper Submission Deadline", tba], ["Notification of Paper Acceptance", tba]] },
  { round: null, rows: [["Camera Ready Submission Deadline", tba], ["Early Bird Registration Deadline", tba], ["Conference Dates", site.dates]] },
] as const;

export default function ImportantDatesPage() {
  const rows = groups.flatMap((g) => g.rows.map(([label, date], i) => ({ round: g.round, label, date, first: i === 0 })));
  return (
    <>
      <PageHeader eyebrow="Submissions" title="Important Dates" description="Deadlines will be published once the call for papers is released." image="/images/nalanda.jpg" />
      <Section>
        <div className="mx-auto max-w-4xl divide-y overflow-hidden rounded-2xl border bg-card">
          {rows.map((r) => (
            <div key={`${r.round}-${r.label}`} className="grid gap-2 px-6 py-5 sm:grid-cols-[10rem_1fr_auto] sm:items-center">
              <span className="font-semibold text-primary">{r.first ? r.round ?? "" : ""}</span>
              <span className="font-medium">{r.label}</span>
              {r.date === tba ? <Badge variant="secondary">{tba}</Badge> : <Badge className="px-3 text-base">{r.date}</Badge>}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
