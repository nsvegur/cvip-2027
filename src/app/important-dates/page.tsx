import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Important Dates" };

const rows = [
  { label: "Paper submission deadline", date: null },
  { label: "Notification of acceptance", date: null },
  { label: "Camera-ready submission", date: null },
  { label: "Early registration", date: null },
  { label: "Conference", date: site.dates },
];

export default function ImportantDatesPage() {
  return (
    <>
      <PageHeader eyebrow="Authors" title="Important Dates" description="Deadlines will be published once the call for papers is released." image="/images/nalanda.jpg" />
      <Section>
        <Card className="mx-auto max-w-3xl py-0">
          <CardContent className="divide-y p-0">
            {rows.map((r) => (
              <div key={r.label} className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
                <span className="font-medium">{r.label}</span>
                {r.date ? <Badge className="px-3 py-3 text-lg">{r.date}</Badge> : <Badge variant="secondary">To be announced</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
