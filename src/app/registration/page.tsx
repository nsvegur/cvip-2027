import type { Metadata } from "next";

import { ComingSoon } from "@/components/site/coming-soon";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";

export const metadata: Metadata = { title: "Registration" };

export default function RegistrationPage() {
  return (
    <>
      <PageHeader eyebrow="Attend" title="Registration" description="Register as an author, delegate or student for CVIP 2027." image="/images/campus-entrance.jpg" />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <ComingSoon title="Registration fees">Fee categories (author, academic, student, industry) will be published here.</ComingSoon>
          <ComingSoon title="Registration portal">The registration link will be added when registration opens.</ComingSoon>
        </div>
      </Section>
    </>
  );
}
