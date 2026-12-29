import type { Metadata } from "next";

import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";

export const metadata: Metadata = { title: "Committee" };

const groups = [
  "Patrons",
  "Honorary General Chairs",
  "General Chairs",
  "Technical Programme Chairs",
  "Steering Committee",
  "Organising Committee",
];

export default function CommitteePage() {
  return (
    <>
      <PageHeader eyebrow="Conference" title="Committee" description="The people organising CVIP 2027 at IIT Indore." image="/images/admin-building.jpg" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((g) => (
            <ComingSoon key={g} title={g}>
              Members will be listed here once the committee is finalised.
            </ComingSoon>
          ))}
        </div>
      </Section>
    </>
  );
}
